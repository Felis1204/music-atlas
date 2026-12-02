#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
PID_FILE="$PROJECT_DIR/.atlas-server.pid"
LOG_FILE="$PROJECT_DIR/.atlas-server.log"
PORT=5173
HOST="127.0.0.1"
URL="http://${HOST}:${PORT}/"
DEFAULT_PROXY="http://127.0.0.1:7897"

# Ensure Homebrew & common Node paths are available when invoked from macOS GUI apps.
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:${PATH:-}"

detect_proxy() {
  if [[ -n "${ATLAS_PROXY:-}" ]]; then
    echo "$ATLAS_PROXY"
    return
  fi
  if [[ -n "${HTTPS_PROXY:-}" ]]; then
    echo "$HTTPS_PROXY"
    return
  fi
  if [[ -n "${https_proxy:-}" ]]; then
    echo "$https_proxy"
    return
  fi

  # Check macOS system HTTP/HTTPS proxy via scutil
  local sc_out
  sc_out="$(scutil --proxy 2>/dev/null || true)"
  if echo "$sc_out" | grep -q "HTTPSEnable : 1"; then
    local h p
    h="$(echo "$sc_out" | awk '/HTTPSProxy :/{print $3; exit}')"
    p="$(echo "$sc_out" | awk '/HTTPSPort :/{print $3; exit}')"
    if [[ -n "$h" && -n "$p" ]]; then
      echo "http://${h}:${p}"
      return
    fi
  fi
  if echo "$sc_out" | grep -q "HTTPEnable : 1"; then
    local h p
    h="$(echo "$sc_out" | awk '/HTTPProxy :/{print $3; exit}')"
    p="$(echo "$sc_out" | awk '/HTTPPort :/{print $3; exit}')"
    if [[ -n "$h" && -n "$p" ]]; then
      echo "http://${h}:${p}"
      return
    fi
  fi

  # Reuse the local proxy when it is running. Otherwise allow a direct connection.
  if lsof -tiTCP:7897 -sTCP:LISTEN >/dev/null 2>&1; then
    echo "$DEFAULT_PROXY"
  fi
}

get_listening_pids() {
  lsof -tiTCP:${PORT} -sTCP:LISTEN 2>/dev/null || true
}

is_running() {
  if [[ -n "$(get_listening_pids)" ]]; then
    return 0
  fi
  if [[ -f "$PID_FILE" ]]; then
    local pid
    pid="$(cat "$PID_FILE" 2>/dev/null || true)"
    if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
      return 0
    fi
  fi
  return 1
}

cmd_status() {
  if is_running; then
    echo "running"
    exit 0
  else
    echo "stopped"
    exit 1
  fi
}

cmd_start() {
  if is_running; then
    echo "already_running"
    exit 0
  fi

  cd "$PROJECT_DIR"
  nohup npm run dev >"$LOG_FILE" 2>&1 </dev/null &
  local bg_pid=$!
  echo "$bg_pid" >"$PID_FILE"

  # Wait up to 8 seconds for Vite to accept HTTP connections
  for _ in $(seq 1 32); do
    if curl -s -o /dev/null --max-time 1 "$URL" 2>/dev/null; then
      echo "started"
      exit 0
    fi
    sleep 0.25
  done

  if is_running; then
    echo "started"
    exit 0
  fi

  echo "failed" >&2
  exit 1
}

cmd_stop() {
  local stopped=0

  if [[ -f "$PID_FILE" ]]; then
    local pid
    pid="$(cat "$PID_FILE" 2>/dev/null || true)"
    if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
      kill "$pid" 2>/dev/null || true
      stopped=1
    fi
    rm -f "$PID_FILE"
  fi

  local pids
  pids="$(get_listening_pids)"
  if [[ -n "$pids" ]]; then
    # shellcheck disable=SC2086
    kill $pids 2>/dev/null || true
    sleep 0.3
    pids="$(get_listening_pids)"
    if [[ -n "$pids" ]]; then
      # shellcheck disable=SC2086
      kill -9 $pids 2>/dev/null || true
    fi
    stopped=1
  fi

  if [[ "$stopped" -eq 1 ]]; then
    echo "stopped"
  else
    echo "not_running"
  fi
}

cmd_fetch_media() {
  local proxy_url
  proxy_url="$(detect_proxy)"
  export http_proxy="$proxy_url"
  export https_proxy="$proxy_url"
  export HTTP_PROXY="$proxy_url"
  export HTTPS_PROXY="$proxy_url"
  export NO_PROXY="localhost,127.0.0.1,::1,*.local"
  export no_proxy="$NO_PROXY"
  export NODE_USE_ENV_PROXY=1

  if [[ -n "$proxy_url" ]]; then
    echo "Wikimedia download connection: HTTP proxy"
  else
    echo "Wikimedia download connection: direct"
  fi
  cd "$PROJECT_DIR"
  node --use-env-proxy "$PROJECT_DIR/scripts/fetch-wikimedia-assets.mjs" "$@"
}

case "${1:-}" in
  status)
    cmd_status
    ;;
  start)
    cmd_start
    ;;
  stop)
    cmd_stop
    ;;
  fetch-media)
    shift
    cmd_fetch_media "$@"
    ;;
  *)
    echo "Usage: $0 {status|start|stop|fetch-media [args...]}" >&2
    exit 2
    ;;
esac
