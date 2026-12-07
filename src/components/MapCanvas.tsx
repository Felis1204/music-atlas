import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import { ArrowUpRight, Minus, Plus, RotateCcw, X } from 'lucide-react';
import worldAtlasRaw from 'world-atlas/countries-110m.json';
import type { Cluster, ClusterLocation, Era, InfluenceLink } from '../types/music';

interface Point { x: number; y: number }
interface Camera extends Point { zoom: number }
interface Size { width: number; height: number }
type FolioSide = 'left' | 'right';
interface Anchor extends Point {
  key: string;
  cluster: Cluster;
  location: ClusterLocation;
}
interface MapPin extends Point { key: string; anchors: Anchor[]; origin?: Point }
interface Rect { x: number; y: number; width: number; height: number }
interface MapLabel extends Rect { pin: MapPin; lines: string[]; detail: string[]; priority: boolean }

interface MapCanvasProps {
  clusters: Cluster[];
  allClusters: Cluster[];
  eras: Era[];
  selectedClusterId: string | null;
  activeLocationId: string | null;
  focusRequest: { clusterId: string; locationId: string | null } | null;
  folioSide: FolioSide | null;
  influence: InfluenceLink | null;
  fitClusterId?: string;
  pathwayClusterIds?: ReadonlySet<string>;
  onSelectCluster: (clusterId: string, locationId: string, side: FolioSide) => void;
}

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 620;
const MIN_ZOOM = 1;
const MAX_ZOOM = 16;

// Precompute static cartographic projection & copperplate paths once at module load.
const projection = geoNaturalEarth1().fitExtent(
  [
    [34, 28],
    [MAP_WIDTH - 34, MAP_HEIGHT - 28],
  ],
  { type: 'Sphere' }
);

const pathGenerator = geoPath(projection);

type WorldTopology = Parameters<typeof feature>[0] & {
  objects: {
    countries: Parameters<typeof feature>[1];
    land?: Parameters<typeof feature>[1];
  };
};

const worldTopology = worldAtlasRaw as unknown as WorldTopology;
const countriesGeo = feature(worldTopology, worldTopology.objects.countries);
const landGeo = worldTopology.objects.land
  ? feature(worldTopology, worldTopology.objects.land)
  : countriesGeo;
const internalBordersGeo = mesh(
  worldTopology,
  worldTopology.objects.countries as unknown as Parameters<typeof mesh>[1],
  (a, b) => a !== b
);

const SPHERE_PATH = pathGenerator({ type: 'Sphere' }) ?? '';
const GRATICULE_PATH = pathGenerator(geoGraticule10()) ?? '';
const LAND_PATH = pathGenerator(landGeo as unknown as GeoPermissibleObjects) ?? '';
const BORDERS_PATH = pathGenerator(internalBordersGeo as unknown as GeoPermissibleObjects) ?? '';

const INITIAL_CAMERA = { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2, zoom: 1 };
const PIN_RADIUS = 16;
const PIN_SPACING = PIN_RADIUS * 2 + 3;
const SPLIT_PINS_AT_ZOOM = 8;
const LABEL_WIDTH = 188;
const LABEL_FONT = '600 15px "Noto Serif SC", "Songti SC", STSong, Georgia, serif';
const DETAIL_FONT = '13px Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
const LABEL_GAP = 5;

function overlaps(a: Rect, b: Rect, gap = LABEL_GAP) {
  return a.x < b.x + b.width + gap && a.x + a.width + gap > b.x &&
    a.y < b.y + b.height + gap && a.y + a.height + gap > b.y;
}

function wrapLabel(value: string, context: CanvasRenderingContext2D, width: number) {
  const lines: string[] = [];
  let line = '';
  for (const token of value.match(/[\p{Script=Latin}\d]+|./gu) ?? []) {
    if (line && context.measureText(line + token).width > width) {
      lines.push(line.trimEnd());
      line = token.trimStart();
    } else {
      line += token;
    }
  }
  if (line) lines.push(line.trimEnd());
  return lines;
}

function mapArc(from: Point, to: Point) {
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const lift = Math.min(80, Math.max(14, distance * 0.21));
  return `M ${from.x} ${from.y} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2 - lift} ${to.x} ${to.y}`;
}

function mapTieArc(
  from: Anchor, to: Anchor, pinsByAnchor: ReadonlyMap<string, MapPin>, offset: Point, scale: number,
) {
  const fromPin = pinsByAnchor.get(from.key);
  const toPin = pinsByAnchor.get(to.key);
  if (fromPin && fromPin === toPin) return null;

  // The map paths use projected coordinates, while rendered pins use screen pixels.
  const endpoint = (anchor: Anchor, pin?: MapPin): Point => pin
    ? { x: (pin.x - offset.x) / scale, y: (pin.y - offset.y) / scale }
    : anchor;
  return mapArc(endpoint(from, fromPin), endpoint(to, toPin));
}

function clampCamera(camera: Camera): Camera {
  const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, camera.zoom));
  if (zoom === 1) return INITIAL_CAMERA;
  return {
    x: Math.min(MAP_WIDTH, Math.max(0, camera.x)),
    y: Math.min(MAP_HEIGHT, Math.max(0, camera.y)),
    zoom,
  };
}

function fitPreviewCamera(
  endpoints: { from: Point; to: Point } | null,
  size: Size,
  baseScale: number,
  inset: { left: number; bottom: number } = { left: 0, bottom: 0 },
): Camera {
  if (!endpoints) return INITIAL_CAMERA;
  const { from, to } = endpoints;
  const width = size.width - inset.left;
  const height = size.height - inset.bottom;
  const availableWidth = Math.max(width - Math.min(250, width * 0.43), 1);
  const availableHeight = Math.max(1, height - (inset.left || inset.bottom ? Math.min(132, height / 2) : 132));
  const scale = Math.min(
    availableWidth / Math.max(1, Math.abs(from.x - to.x)),
    availableHeight / Math.max(1, Math.abs(from.y - to.y)),
  );
  const zoom = Math.min(7, scale / baseScale);
  const pixelsPerUnit = Math.max(1, zoom) * baseScale;
  return clampCamera({
    x: (from.x + to.x) / 2 - inset.left / 2 / pixelsPerUnit,
    y: (from.y + to.y) / 2 + (inset.bottom / 2 + 23) / pixelsPerUnit,
    zoom,
  });
}

function canPlacePin(point: Point, safe: Rect) {
  return point.x >= safe.x + PIN_RADIUS && point.x <= safe.x + safe.width - PIN_RADIUS &&
    point.y >= safe.y + PIN_RADIUS && point.y <= safe.y + safe.height - PIN_RADIUS;
}

function groupMapPins(
  anchors: Anchor[], offset: Point, scale: number, safe: Rect, preview: boolean, zoom = 1,
): MapPin[] {
  const visible = anchors.map((anchor) => ({
    anchor, x: offset.x + anchor.x * scale, y: offset.y + anchor.y * scale,
  })).filter((point) => canPlacePin(point, safe));

  const groups: (Point & { members: typeof visible })[] = [];
  for (const point of visible) {
    const group = groups.find((item) => Math.hypot(item.x - point.x, item.y - point.y) < PIN_SPACING);
    if (group) group.members.push(point);
    else groups.push({ x: point.x, y: point.y, members: [point] });
  }

  const occupied: Point[] = [...groups];
  return groups.flatMap((group): MapPin[] => {
    const members = group.members;
    const joined = members.map((member) => member.anchor);
    const aggregate = { x: group.x, y: group.y, anchors: joined, key: joined.map((anchor) => anchor.key).join('|') };
    if (members.length === 1 || (!preview && zoom < SPLIT_PINS_AT_ZOOM)) return [aggregate];

    // Keep the atlas coordinates intact and fan out the overlapping controls around them.
    occupied.splice(occupied.indexOf(group), 1);
    const center = {
      x: members.reduce((sum, member) => sum + member.x, 0) / members.length,
      y: members.reduce((sum, member) => sum + member.y, 0) / members.length,
    };
    const firstRadius = Math.ceil(PIN_SPACING / (2 * Math.sin(Math.PI / members.length))) + 3;
    for (let radius = firstRadius; radius <= firstRadius + 64; radius += 8) {
      const inset = PIN_RADIUS + radius;
      const ringX = Math.max(safe.x + inset, Math.min(center.x, safe.x + safe.width - inset));
      const ringY = Math.max(safe.y + inset, Math.min(center.y, safe.y + safe.height - inset));
      for (let rotation = 0; rotation < 12; rotation++) {
        const points = members.map((_, index) => {
          const angle = -Math.PI / 2 + rotation * Math.PI / 6 + index * 2 * Math.PI / members.length;
          return { x: ringX + Math.cos(angle) * radius, y: ringY + Math.sin(angle) * radius };
        });
        if (!points.every((point) => canPlacePin(point, safe) && occupied.every(
          (other) => Math.hypot(point.x - other.x, point.y - other.y) >= PIN_SPACING,
        ))) continue;
        occupied.push(...points);
        return points.map((point, index) => {
          const { anchor, x, y } = members[index];
          return { ...point, anchors: [anchor], key: anchor.key, origin: { x, y } };
        });
      }
    }

    occupied.push(group);
    return [aggregate];
  });
}

function placeMapLabels(
  pins: MapPin[], safe: Rect, context: CanvasRenderingContext2D, selectedClusterId: string | null,
  activeLocationId: string | null, preview: boolean, eraById: Map<Era['id'], Era>,
  pathwayClusterIds?: ReadonlySet<string>,
): MapLabel[] {
  const ranked = [...pins].sort((a, b) => {
    const rank = (pin: MapPin) => pin.anchors.some((anchor) => anchor.cluster.id === selectedClusterId &&
      (activeLocationId === null || anchor.location.id === activeLocationId)) ? 0 :
      pin.origin ? 1 :
      pathwayClusterIds && pathwayClusterIds.size > 0 && pin.anchors.some((anchor) => pathwayClusterIds.has(anchor.cluster.id)) ? 1.5 :
      pin.anchors.length > 1 ? 3 : 2;
    return rank(a) - rank(b);
  });
  const blocked: Rect[] = pins.map((pin) => ({
    x: pin.x - PIN_RADIUS, y: pin.y - PIN_RADIUS, width: PIN_RADIUS * 2, height: PIN_RADIUS * 2,
  }));
  const labelWidth = preview ? Math.min(LABEL_WIDTH, Math.max(120, (safe.width - 48) / 2)) : LABEL_WIDTH;
  const placed: MapLabel[] = [];
  const previewCandidates: MapLabel[][] = [];
  for (const pin of ranked) {
    const first = pin.anchors[0];
    const places = [...new Set(pin.anchors.map((a) => a.location.name))];
    const aggregate = pin.anchors.length > 1;
    const useLocationLabel = preview || (Boolean(pin.origin) && safe.width < 520);
    const title = aggregate ? (places.length === 1 ? places[0] : '相邻地点') :
      useLocationLabel ? first.location.name : first.cluster.title;
    const era = useLocationLabel ? eraById.get(first.cluster.eraId)?.shortTitle : null;
    const subtitle = aggregate ? `${pin.anchors.length} 个坐标` : era ?? first.location.name;
    context.font = LABEL_FONT;
    const lines = wrapLabel(title, context, labelWidth - 22);
    const titleWidth = Math.max(...lines.map((line) => context.measureText(line).width));
    context.font = DETAIL_FONT;
    const detail = wrapLabel(subtitle, context, labelWidth - 22);
    const detailWidth = Math.max(...detail.map((line) => context.measureText(line).width));
    const width = Math.ceil(Math.max(titleWidth, detailWidth)) + 22;
    const height = lines.length * 20 + detail.length * 17 + 13;
    const d = PIN_RADIUS + LABEL_GAP + 2;
    const choices = [
      { x: pin.x + d, y: pin.y - height / 2 },
      { x: pin.x - d - width, y: pin.y - height / 2 },
      { x: pin.x - width / 2, y: pin.y + d },
      { x: pin.x - width / 2, y: pin.y - d - height },
      { x: pin.x + d, y: pin.y + d },
      { x: pin.x - d - width, y: pin.y + d },
      { x: pin.x + d, y: pin.y - d - height },
      { x: pin.x - d - width, y: pin.y - d - height },
    ];
    if (preview || pin.origin) {
      const x = Math.min(safe.x + safe.width - width, Math.max(safe.x, pin.x - width / 2));
      choices.push(
        { x, y: pin.y - d - height },
        { x, y: pin.y + d },
        { x, y: safe.y },
        { x, y: safe.y + safe.height - height },
      );
      if (preview) {
        for (const edgeX of [safe.x, safe.x + safe.width - width]) {
          choices.push(
            { x: edgeX, y: pin.y - height / 2 },
            { x: edgeX, y: pin.y - d - height },
            { x: edgeX, y: pin.y + d },
            { x: edgeX, y: safe.y },
            { x: edgeX, y: safe.y + safe.height - height },
          );
        }
      }
    }
    const candidates: MapLabel[] = [];
    for (const choice of choices) {
      const box = { ...choice, width, height };
      if (box.x < safe.x || box.y < safe.y || box.x + width > safe.x + safe.width ||
        box.y + height > safe.y + safe.height || blocked.some((other) => overlaps(box, other))) continue;
      const label = {
        ...box, pin, lines, detail,
        priority: pin.anchors.some((a) => a.cluster.id === selectedClusterId),
      };
      if (preview) candidates.push(label);
      else {
        blocked.push(box);
        placed.push(label);
        break;
      }
    }
    if (preview) previewCandidates.push(candidates);
  }
  if (preview) {
    const [first = [], second = []] = previewCandidates;
    for (const label of first) {
      const other = second.find((candidate) => !overlaps(label, candidate));
      if (other) return [label, other];
    }
    return [first[0] ?? second[0]].filter(Boolean);
  }
  return placed;
}

export function MapCanvas({
  clusters, allClusters, eras, selectedClusterId, activeLocationId, focusRequest,
  folioSide, influence, fitClusterId, pathwayClusterIds, onSelectCluster,
}: MapCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pinPickerRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number>(0);
  const compareId = influence?.id;
  const handledFocusRef = useRef<typeof focusRequest>(null);
  const dragRef = useRef<{ id: number; start: Point; camera: Camera } | null>(null);
  const measurementRef = useRef<CanvasRenderingContext2D | null>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });
  const [folioWidth, setFolioWidth] = useState(0);
  const [fontVersion, setFontVersion] = useState(0);
  const [camera, setCamera] = useState(INITIAL_CAMERA);
  const [previewCamera, setPreviewCamera] = useState<{ id: string; value: Camera } | null>(null);
  const [hoveredClusterId, setHoveredClusterId] = useState<string | null>(null);
  const [openPinKey, setOpenPinKey] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      setSize({ width: stage.clientWidth, height: stage.clientHeight });
      const folio = stage.parentElement?.querySelector<HTMLElement>('.atlas-folio-dock');
      setFolioWidth(folio?.offsetWidth ?? 0);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    measure();
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const folio = stageRef.current?.parentElement?.querySelector<HTMLElement>('.atlas-folio-dock');
    if (!folio || !folioSide) {
      setFolioWidth(0);
      return;
    }
    const measure = () => setFolioWidth(folio.offsetWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(folio);
    measure();
    return () => observer.disconnect();
  }, [folioSide]);

  useEffect(() => {
    const fonts = document.fonts;
    if (!fonts) return;
    const invalidate = () => setFontVersion((value) => value + 1);
    fonts.addEventListener('loadingdone', invalidate);
    return () => fonts.removeEventListener('loadingdone', invalidate);
  }, []);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [compareId]);
  useEffect(() => {
    if (!compareId) setPreviewCamera(null);
  }, [compareId]);

  const anchorsByCluster = useMemo(() => {
    const entries = allClusters.map((cluster) => {
      const anchors: Anchor[] = [];
      for (const location of cluster.locations) {
        const point = projection(location.coordinates);
        if (point) anchors.push({
          key: `${cluster.id}:${location.id}`, cluster, location, x: point[0], y: point[1],
        });
      }
      return [cluster.id, anchors] as const;
    });
    return new Map(entries);
  }, [allClusters]);
  const eraById = useMemo(() => new Map(eras.map((era) => [era.id, era])), [eras]);
  const endpoints = useMemo(() => {
    if (!influence) return null;
    const getAnchor = (id: string, locationId?: string) => {
      const anchors = anchorsByCluster.get(id);
      return anchors?.find((a) => a.location.id === locationId) ??
        anchors?.find((a) => a.location.primary) ?? anchors?.[0];
    };
    const from = getAnchor(influence.fromClusterId, influence.fromLocationId);
    const to = getAnchor(influence.toClusterId, influence.toLocationId);
    return from && to ? { from, to } : null;
  }, [anchorsByCluster, influence]);

  const baseScale = Math.min(size.width / MAP_WIDTH, size.height / MAP_HEIGHT) || 1;
  const [first, second] = anchorsByCluster.get(fitClusterId ?? '') ?? [];
  const guideInset = fitClusterId
    ? size.width >= 620
      ? { left: Math.min(430, size.width * 0.42) + 24, bottom: 0 }
      : { left: 0, bottom: size.height / 2 }
    : undefined;
  const pair = endpoints ?? (first && second ? { from: first, to: second } : null);
  const fittedView = influence || pair ? fitPreviewCamera(pair, size, baseScale, guideInset) : camera;
  const view = influence && previewCamera?.id === influence.id ? previewCamera.value : fittedView;
  const scale = view.zoom * baseScale;
  const offsetX = size.width / 2 - view.x * scale;
  const offsetY = size.height / 2 - view.y * scale;
  const dockWidth = size.width >= 960 ? folioWidth : 0;
  const safe = useMemo(() => ({
    x: (folioSide === 'left' ? dockWidth : 0) + 10,
    y: 10,
    width: Math.max(0, size.width - dockWidth - 20),
    height: Math.max(0, size.height - 66),
  }), [dockWidth, folioSide, size.height, size.width]);

  useEffect(() => {
    if (!focusRequest || focusRequest === handledFocusRef.current || !size.width || influence) return;
    if (folioSide && size.width >= 960 && !dockWidth) return;
    handledFocusRef.current = focusRequest;
    const anchors = anchorsByCluster.get(focusRequest.clusterId);
    const anchor = anchors?.find((item) => item.location.id === focusRequest.locationId) ??
      anchors?.find((item) => item.location.primary) ?? anchors?.[0];
    if (!anchor) return;
    const x = size.width / 2 + (anchor.x - camera.x) * camera.zoom * baseScale;
    const y = size.height / 2 + (anchor.y - camera.y) * camera.zoom * baseScale;
    if (x > safe.x + 40 && x < safe.x + safe.width - 40 &&
      y > safe.y + 25 && y < safe.y + safe.height - 25) return;
    const zoom = Math.max(camera.zoom, 1.65);
    cancelAnimationFrame(frameRef.current);
    setCamera(clampCamera({
      x: anchor.x - (safe.x + safe.width / 2 - size.width / 2) / (zoom * baseScale),
      y: anchor.y - (safe.y + safe.height / 2 - size.height / 2) / (zoom * baseScale),
      zoom,
    }));
  }, [anchorsByCluster, baseScale, camera, focusRequest, folioSide, dockWidth, influence, safe, size]);

  const anchors = useMemo(() => {
    if (endpoints) {
      const pair = [endpoints.from, endpoints.to];
      return pair.filter((a, index) => index === 0 || a.key !== pair[0].key);
    }
    return clusters.flatMap((cluster) => anchorsByCluster.get(cluster.id) ?? []);
  }, [anchorsByCluster, clusters, endpoints]);

  const pins = useMemo(() => groupMapPins(
    anchors, { x: offsetX, y: offsetY }, scale, safe, Boolean(endpoints), view.zoom,
  ), [anchors, endpoints, offsetX, offsetY, safe, scale, view.zoom]);

  const labels = useMemo(() => {
    if (!size.width || isDragging) return [];
    measurementRef.current ??= document.createElement('canvas').getContext('2d');
    const context = measurementRef.current;
    if (!context) return [];
    return placeMapLabels(
      pins, safe, context, selectedClusterId, activeLocationId, Boolean(endpoints), eraById,
      influence ? undefined : pathwayClusterIds,
    );
  // Font completion invalidates measured widths without changing layout inputs.
  }, [activeLocationId, endpoints, eraById, fontVersion, influence, isDragging, pathwayClusterIds, pins, safe, selectedClusterId, size.width]);

  function commitCamera(value: Camera) {
    if (influence) setPreviewCamera({ id: influence.id, value });
    else setCamera(value);
  }

  function updateCamera(next: Camera, animated = false) {
    cancelAnimationFrame(frameRef.current);
    setOpenPinKey(null);
    const target = clampCamera(next);
    if (!animated || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commitCamera(target);
      return;
    }
    const start = performance.now();
    const advance = (now: number) => {
      const fraction = Math.min(1, (now - start) / 210);
      const ease = 1 - (1 - fraction) ** 3;
      commitCamera({
        x: view.x + (target.x - view.x) * ease,
        y: view.y + (target.y - view.y) * ease,
        zoom: view.zoom + (target.zoom - view.zoom) * ease,
      });
      if (fraction < 1) frameRef.current = requestAnimationFrame(advance);
    };
    frameRef.current = requestAnimationFrame(advance);
  }

  function zoomAt(factor: number, point: Point, animated = false) {
    const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, view.zoom * factor));
    updateCamera({
      zoom,
      x: view.x + (point.x - size.width / 2) * (1 / view.zoom - 1 / zoom) / baseScale,
      y: view.y + (point.y - size.height / 2) * (1 / view.zoom - 1 / zoom) / baseScale,
    }, animated);
  }

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const wheel = (event: WheelEvent) => {
      if ((event.target as Element | null)?.closest?.('[data-map-scroll]')) return;
      event.preventDefault();
      const rect = stage.getBoundingClientRect();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? size.height : 1);
      zoomAt(Math.exp(-delta * 0.0016), { x: event.clientX - rect.left, y: event.clientY - rect.top });
    };
    stage.addEventListener('wheel', wheel, { passive: false });
    return () => stage.removeEventListener('wheel', wheel);
  });

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || dragRef.current || (event.target as Element | null)?.closest?.('[data-map-control]')) return;
    cancelAnimationFrame(frameRef.current);
    setOpenPinKey(null);
    dragRef.current = { id: event.pointerId, start: { x: event.clientX, y: event.clientY }, camera: view };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.start.x;
    const dy = event.clientY - drag.start.y;
    if (Math.hypot(dx, dy) < 4 && !isDragging) return;
    setIsDragging(true);
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => commitCamera(clampCamera({
      ...drag.camera, x: drag.camera.x - dx / scale, y: drag.camera.y - dy / scale,
    })));
  }

  function pointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragRef.current?.id !== event.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);
  }

  function selectAnchor(anchor: Anchor, screenX: number) {
    setOpenPinKey(null);
    setHoveredClusterId(null);
    onSelectCluster(anchor.cluster.id, anchor.location.id, screenX < size.width / 2 ? 'right' : 'left');
  }

  function activatePin(pin: MapPin) {
    if (pin.anchors.length === 1) {
      selectAnchor(pin.anchors[0], pin.x);
    } else {
      setOpenPinKey(openPinKey === pin.key ? null : pin.key);
    }
  }

  const openPin = pins.find((pin) => pin.key === openPinKey);
  useEffect(() => {
    if (openPinKey) pinPickerRef.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [openPinKey]);
  const pickerWidth = Math.min(370, safe.width);
  const pickerLeft = openPin ? Math.min(
    safe.x + safe.width - pickerWidth,
    Math.max(safe.x, openPin.x + PIN_RADIUS + 9),
  ) : safe.x;
  const previewFrom = endpoints && pins.find((pin) => pin.anchors[0].key === endpoints.from.key);
  const previewTo = endpoints && pins.find((pin) => pin.anchors[0].key === endpoints.to.key);
  const previewArc = endpoints ? mapArc(
    previewFrom ?? { x: offsetX + endpoints.from.x * scale, y: offsetY + endpoints.from.y * scale },
    previewTo ?? { x: offsetX + endpoints.to.x * scale, y: offsetY + endpoints.to.y * scale },
  ) : null;
  const zoomPoint = { x: safe.x + safe.width / 2, y: safe.y + safe.height / 2 };
  const pinsByAnchor = new Map(pins.flatMap((pin) => pin.anchors.map((anchor) => [anchor.key, pin] as const)));
  const tiePaths = clusters.flatMap((cluster) => {
    if (influence) return [];
    const locations = [...(anchorsByCluster.get(cluster.id) ?? [])].sort((a, b) => a.x - b.x);
    const active = cluster.id === hoveredClusterId || cluster.id === selectedClusterId;
    return locations.slice(1).map((to, index) => {
      const arc = mapTieArc(locations[index], to, pinsByAnchor, { x: offsetX, y: offsetY }, scale);
      return arc && (
        <path key={to.key} d={arc} vectorEffect="non-scaling-stroke"
          fill="none" stroke={active ? '#8B2624' : '#80694C'} strokeWidth={active ? 2 : 1.2}
          strokeOpacity={active ? 0.95 : 0.49} strokeDasharray="4 5" />
      );
    });
  });

  return (
    <div ref={stageRef} data-tour="map" className={`atlas-map parchment-stage ${isDragging ? 'is-dragging' : ''}`}
      role="region" aria-label="世界音乐史交互舆图"
      onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd}
      onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && openPinKey) {
          event.stopPropagation();
          setOpenPinKey(null);
        }
      }}>
      <svg className="atlas-map-art" width={size.width} height={size.height} aria-hidden="true">
        <defs>
          <clipPath id="atlas-sphere-clip"><path d={SPHERE_PATH} /></clipPath>
          <radialGradient id="atlas-ocean-glow">
            <stop offset="0%" stopColor="#F0EBDF" />
            <stop offset="100%" stopColor="#E4DDD0" />
          </radialGradient>
          <marker id="atlas-connection-arrow" markerUnits="userSpaceOnUse" orient="auto"
            markerWidth="10" markerHeight="8" refX="19" refY="4">
            <path d="M 0 0 L 10 4 L 0 8 Z" fill="#8B2624" />
          </marker>
        </defs>
        <g data-atlas-camera=""
          style={{
            transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
          }}>
          <g clipPath="url(#atlas-sphere-clip)">
            <path d={SPHERE_PATH} fill="url(#atlas-ocean-glow)" />
            <path d={GRATICULE_PATH} fill="none" stroke="#CBBFA9" strokeWidth="0.65" vectorEffect="non-scaling-stroke" />
            <path d={LAND_PATH} fill="#F6EFE1" stroke="#A89679" strokeWidth="0.85" vectorEffect="non-scaling-stroke" />
            <path d={BORDERS_PATH} fill="none" stroke="#CDBDA4" strokeOpacity="0.62" strokeWidth="0.55" vectorEffect="non-scaling-stroke" />
          </g>
          <path d={SPHERE_PATH} fill="none" stroke="#A89679" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          {tiePaths}
        </g>
        {previewArc && (
          <path data-atlas-influence="" d={previewArc} fill="none" stroke="#8B2624"
            strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#atlas-connection-arrow)" />
        )}
        {pins.map(({ key, x, y, origin }) => origin && (
          <g key={key} data-atlas-pin-origin="">
            <line x1={origin.x} y1={origin.y} x2={x} y2={y} stroke="#78634c" strokeWidth="1" />
            <circle cx={origin.x} cy={origin.y} r="2" fill="#78634c" />
          </g>
        ))}
        {labels.map(({ pin, x, y, width, height }) => (
          <line key={pin.key} x1={pin.x} y1={pin.y}
            x2={Math.max(x, Math.min(x + width, pin.x))}
            y2={Math.max(y, Math.min(y + height, pin.y))}
            stroke="#978064" strokeWidth="1" />
        ))}
      </svg>

      {pins.map((pin) => {
        const first = pin.anchors[0];
        const cluster = first.cluster;
        const aggregate = pin.anchors.length > 1;
        const active = Boolean(endpoints) || pin.anchors.some((a) => a.cluster.id === selectedClusterId || a.cluster.id === hoveredClusterId);
        const current = pin.anchors.some((a) => a.cluster.id === selectedClusterId && a.location.id === activeLocationId);
        const inPathway = Boolean(!influence && pathwayClusterIds?.size && pin.anchors.some((a) => pathwayClusterIds.has(a.cluster.id)));
        return (
          <button key={pin.key} type="button" data-map-control="" data-atlas-pin=""
            className={`atlas-pin ${aggregate ? 'atlas-pin-group' : ''} ${inPathway ? 'is-pathway' : ''} ${active ? 'is-active' : ''} ${current ? 'is-current' : ''}`}
            style={{ left: pin.x, top: pin.y, '--pin-color': eraById.get(cluster.eraId)?.accentColor } as CSSProperties}
            aria-label={aggregate ? `查看相邻的 ${pin.anchors.length} 个坐标` : `${cluster.title} · ${first.location.name}`}
            aria-expanded={aggregate ? openPinKey === pin.key : undefined}
            title={aggregate ? undefined : `${cluster.title} · ${first.location.name}`}
            onMouseEnter={() => !aggregate && setHoveredClusterId(cluster.id)}
            onMouseLeave={() => setHoveredClusterId(null)}
            onFocus={() => !aggregate && setHoveredClusterId(cluster.id)}
            onBlur={() => setHoveredClusterId(null)}
            onClick={() => activatePin(pin)}>
            {aggregate ? pin.anchors.length : <span />}
          </button>
        );
      })}

      {labels.map((label) => {
        const labelHovered = label.pin.anchors.some((a) => a.cluster.id === hoveredClusterId);
        return (
          <button key={label.pin.key} type="button" tabIndex={-1} data-map-control="" data-atlas-label=""
            className={`atlas-map-label ${label.priority ? 'is-current' : ''} ${labelHovered ? 'is-active' : ''}`}
            style={{ left: label.x, top: label.y, width: label.width, height: label.height }}
            title={label.pin.anchors.length === 1 ? label.pin.anchors[0].cluster.title : undefined}
            onMouseEnter={() => label.pin.anchors.length === 1 && setHoveredClusterId(label.pin.anchors[0].cluster.id)}
            onMouseLeave={() => setHoveredClusterId(null)}
            onClick={() => activatePin(label.pin)}>
            <span className="atlas-map-label-title">{label.lines.join('\n')}</span>
            <span className="atlas-map-label-detail">{label.detail.join('\n')}</span>
          </button>
        );
      })}

      {openPin && (
        <section ref={pinPickerRef} data-map-control="" data-map-scroll="" className="atlas-pin-picker" aria-label="相邻的地图坐标"
          style={{ left: pickerLeft, top: safe.y, width: pickerWidth, maxHeight: safe.height }}>
          <header>
            <h2>附近的 {openPin.anchors.length} 个坐标</h2>
            <button type="button" className="atlas-icon" aria-label="关闭坐标列表" onClick={() => setOpenPinKey(null)}><X size={18} /></button>
          </header>
          {openPin.anchors.map((anchor) => (
            <button key={anchor.key} type="button" className="atlas-place-row"
              onMouseEnter={() => setHoveredClusterId(anchor.cluster.id)}
              onMouseLeave={() => setHoveredClusterId(null)}
              onFocus={() => setHoveredClusterId(anchor.cluster.id)}
              onBlur={() => setHoveredClusterId(null)}
              onClick={() => selectAnchor(anchor, offsetX + anchor.x * scale)}>
              <span><strong>{anchor.cluster.title}</strong>
                <small>{anchor.location.name} · {eraById.get(anchor.cluster.eraId)?.shortTitle}</small></span>
              <ArrowUpRight size={16} />
            </button>
          ))}
        </section>
      )}

      <div className="atlas-map-controls" data-map-control=""
        style={{ left: safe.x + 6 }}>
        <button type="button" className="atlas-icon" aria-label="缩小舆图" disabled={view.zoom <= MIN_ZOOM}
          onClick={() => zoomAt(1 / 1.45, zoomPoint, true)}><Minus size={18} /></button>
        <button type="button" className="atlas-icon" aria-label="放大舆图" disabled={view.zoom >= MAX_ZOOM}
          onClick={() => zoomAt(1.45, zoomPoint, true)}><Plus size={18} /></button>
        <button type="button" className="atlas-icon atlas-reset-map" onClick={() => updateCamera(influence ? fittedView : INITIAL_CAMERA, true)}>
          <RotateCcw size={15} /> <span>重置视角</span>
        </button>
      </div>
      {!influence && (clusters.some((cluster) => cluster.locations.length > 1) || Boolean(pathwayClusterIds?.size)) && (
        <div className="atlas-map-legend" style={{ right: size.width - safe.x - safe.width + 6 }}>
          {Boolean(pathwayClusterIds?.size) && (
            <span className="atlas-map-legend-item">
              <span className="atlas-map-legend-ring" aria-hidden="true" /> 主题路线站目
            </span>
          )}
          {clusters.some((cluster) => cluster.locations.length > 1) && (
            <span className="atlas-map-legend-item">
              <span className="atlas-map-legend-line" aria-hidden="true" /> 虚线连接同一聚落的地点
            </span>
          )}
        </div>
      )}
    </div>
  );
}
