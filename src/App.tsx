import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, List, MapPin, Route, X } from 'lucide-react';
import { ALL_CLUSTERS } from './data/clusters';
import { ERAS } from './data/eras';
import { GLOSSARY_IDS, type GlossaryId } from './data/glossary-ids';
import { INFLUENCE_LINKS } from './data/influences';
import { CURATED_PATHWAYS } from './data/pathways';
import type { EntryLevel, EraId, InfluenceLink } from './types/music';
import { useAtlasProgress } from './hooks/useAtlasProgress';
import { MapCanvas } from './components/MapCanvas';
import { TimelineScrubber } from './components/TimelineScrubber';
import { ReadingFolio } from './components/ReadingFolio';
import { SearchFilterBar } from './components/SearchFilterBar';
import { PathwayDrawer } from './components/PathwayDrawer';
import { GlossaryModal } from './components/GlossaryPopover';
import { NotesExportModal } from './components/NotesExportModal';
import { TOUR_STEPS, WelcomeGuideModal } from './components/WelcomeGuideModal';

const CLUSTERS_BY_ID = new Map(ALL_CLUSTERS.map((cluster) => [cluster.id, cluster]));
const ERAS_BY_ID = new Map(ERAS.map((era) => [era.id, era]));
const ONBOARDING_STORAGE_KEY = 'atlas-of-sound-onboarding-v1';
const GUIDE_ERA = ERAS_BY_ID.get('era-08') ?? null;
const GUIDE_CLUSTERS = ALL_CLUSTERS.filter((cluster) => cluster.eraId === GUIDE_ERA?.id);
const GUIDE_CLUSTER = CLUSTERS_BY_ID.get('c33') ?? null;
const GUIDE_LOCATION = 'c33-paris';
const GUIDE_WORK = { id: 'rite-of-spring' };
const GUIDE_LINK = INFLUENCE_LINKS.find((link) => link.id === 'inf-34') ?? null;
const STARTER_PATHWAY = CURATED_PATHWAYS.find((pathway) => pathway.id === 'p-starter');

interface GuideSession {
  mode: 'automatic' | 'forced' | 'manual';
  step: number;
  showInfluence: boolean;
}

const ATLAS_STATS = (() => {
  let locationCount = 0;
  let composerCount = 0;
  let workCount = 0;
  for (const cluster of ALL_CLUSTERS) {
    locationCount += cluster.locations.length;
    composerCount += cluster.composers.length;
    for (const composer of cluster.composers) {
      workCount += composer.works.length;
    }
  }
  return {
    eraCount: ERAS.length,
    clusterCount: ALL_CLUSTERS.length,
    locationCount,
    composerCount,
    workCount,
    glossaryCount: GLOSSARY_IDS.length,
    pathwayCount: CURATED_PATHWAYS.length,
    influenceCount: INFLUENCE_LINKS.length,
  };
})();

interface OnboardingPref {
  dismissed: boolean;
  autoShow: boolean;
}

function readOnboardingPref(): OnboardingPref {
  const envDefault = import.meta.env.VITE_ENABLE_ONBOARDING !== 'false';
  try {
    const raw = window.localStorage.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return { dismissed: false, autoShow: envDefault };
    const parsed = JSON.parse(raw) as Partial<OnboardingPref>;
    return {
      dismissed: parsed.dismissed === true,
      autoShow: typeof parsed.autoShow === 'boolean' ? parsed.autoShow : envDefault,
    };
  } catch {
    return { dismissed: false, autoShow: envDefault };
  }
}

function writeOnboardingPref(pref: OnboardingPref) {
  try {
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(pref));
  } catch {
    // Ignore storage quota or private-mode failures.
  }
}

function initialGuide(pref: OnboardingPref): GuideSession | null {
  const guideParam = new URLSearchParams(window.location.search).get('guide');
  if (guideParam === '1' || guideParam === 'true') {
    return { mode: 'forced', step: 0, showInfluence: false };
  }
  if (guideParam === '0' || guideParam === 'false') return null;
  return pref.autoShow && !pref.dismissed
    ? { mode: 'automatic', step: 0, showInfluence: false }
    : null;
}

export function App() {
  const progress = useAtlasProgress();
  const [selectedEraId, setSelectedEraId] = useState<EraId | 'all'>('all');
  const [selectedClusterId, setSelectedClusterId] = useState<string | null>(null);
  const [activeLocationId, setActiveLocationId] = useState<string | null>(null);
  const [focusWork, setFocusWork] = useState<{ id: string } | null>(null);
  const [focusRequest, setFocusRequest] = useState<{ clusterId: string; locationId: string | null } | null>(null);
  const [folioSide, setFolioSide] = useState<'left' | 'right'>('right');
  const [isFolioOpen, setIsFolioOpen] = useState(false);
  const [isFolioExpanded, setIsFolioExpanded] = useState(false);
  const [entryFilter, setEntryFilter] = useState<EntryLevel | 'all'>('all');
  const [activePathwayId, setActivePathwayId] = useState<string | null>(null);
  const [activeInfluence, setActiveInfluence] = useState<InfluenceLink | null>(null);
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const [isPathwayDrawerOpen, setIsPathwayDrawerOpen] = useState(false);
  const [activeGlossaryTermId, setActiveGlossaryTermId] = useState<GlossaryId | null>(null);
  const [isGlossaryIndexOpen, setIsGlossaryIndexOpen] = useState(false);
  const [isNotesExportOpen, setIsNotesExportOpen] = useState(false);
  const [onboardingPref, setOnboardingPref] = useState<OnboardingPref>(() => readOnboardingPref());
  const [guide, setGuide] = useState<GuideSession | null>(() => initialGuide(onboardingPref));
  const guideStep = guide ? TOUR_STEPS[guide.step].id : null;
  const guideConnections = guideStep === 'connections';
  const guideFolio = guideStep === 'folio' || guideStep === 'work';
  const guideEra = guideFolio || guideConnections || guideStep === 'timeline' ? GUIDE_ERA : null;
  const guideInfluence = guide?.showInfluence ? GUIDE_LINK : null;
  const guideAutoEnabled = onboardingPref.autoShow && !onboardingPref.dismissed;
  const guideSuppressDefault = guide?.mode === 'automatic' || !guideAutoEnabled;

  const selectedEra = selectedEraId === 'all' ? null : ERAS_BY_ID.get(selectedEraId) ?? null;
  const selectedCluster = CLUSTERS_BY_ID.get(selectedClusterId ?? '') ?? null;
  const activePathway = CURATED_PATHWAYS.find((pathway) => pathway.id === activePathwayId) ?? null;
  const pathwayClusterIds = useMemo(
    () => new Set(activePathway?.steps.map((step) => step.clusterId) ?? []),
    [activePathway],
  );
  const pathwaySummary = useMemo(() => {
    if (!activePathway) return null;
    const total = activePathway.steps.length;
    const listened = activePathway.steps.filter((step) => progress.isListened(step.workId)).length;
    const nextStep = activePathway.steps.find((step) => !progress.isListened(step.workId)) ?? activePathway.steps[0];
    let nextWorkTitle = '';
    if (nextStep) {
      const targetCluster = CLUSTERS_BY_ID.get(nextStep.clusterId);
      const matchedWork = targetCluster?.composers
        .flatMap((composer) => composer.works)
        .find((work) => work.id === nextStep.workId);
      nextWorkTitle = matchedWork?.title ?? targetCluster?.title ?? '';
    }
    return {
      total,
      listened,
      completed: total > 0 && listened >= total,
      nextStep,
      nextWorkTitle,
    };
  }, [activePathway, progress]);
  const eraClusters = useMemo(() => ALL_CLUSTERS.filter(
    (cluster) => selectedEraId === 'all' || cluster.eraId === selectedEraId,
  ), [selectedEraId]);
  const visibleClusters = useMemo(() => eraClusters.filter((cluster) =>
    entryFilter === 'all' || cluster.composers.some((composer) =>
      composer.works.some((work) => work.entryLevel === entryFilter)),
  ), [entryFilter, eraClusters]);
  const shouldRenderFolio = isFolioOpen && (selectedCluster !== null || selectedEra !== null);
  const isReadingFocused = shouldRenderFolio && isFolioExpanded && !activeInfluence;

  useEffect(() => {
    const leaveFocusedView = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (guide || isGlossaryIndexOpen || activeGlossaryTermId || isNotesExportOpen || isPathwayDrawerOpen) return;
      if (activeInfluence) setActiveInfluence(null);
      else if (isReadingFocused) setIsFolioExpanded(false);
    };
    window.addEventListener('keydown', leaveFocusedView);
    return () => window.removeEventListener('keydown', leaveFocusedView);
  }, [activeInfluence, activeGlossaryTermId, isGlossaryIndexOpen, isNotesExportOpen, isPathwayDrawerOpen, isReadingFocused, guide]);

  function updateGuidePreference(pref: OnboardingPref) {
    setOnboardingPref(pref);
    writeOnboardingPref(pref);
  }

  function closeGuide(suppressAutoShow: boolean) {
    if (guide?.mode === 'automatic') {
      updateGuidePreference({ ...onboardingPref, dismissed: suppressAutoShow });
    } else if (suppressAutoShow !== guideSuppressDefault) {
      updateGuidePreference({ dismissed: suppressAutoShow, autoShow: !suppressAutoShow });
    }
    setGuide(null);
  }

  function startGuidePathway(suppressAutoShow: boolean) {
    closeGuide(suppressAutoShow);
    if (!STARTER_PATHWAY) return;
    setActivePathwayId(STARTER_PATHWAY.id);
    setIsFolioExpanded(false);
    const firstStep = STARTER_PATHWAY.steps[0];
    if (firstStep) selectCluster(firstStep.clusterId, undefined, firstStep.workId);
    else setIsPathwayDrawerOpen(true);
  }

  function clearCluster() {
    setSelectedClusterId(null);
    setActiveLocationId(null);
    setFocusWork(null);
    setFocusRequest(null);
  }

  function closeFolio() {
    clearCluster();
    setIsFolioOpen(false);
    setIsFolioExpanded(false);
    setActiveInfluence(null);
  }

  function selectEra(eraId: EraId | 'all') {
    if (eraId === selectedEraId && !activeInfluence) return;
    setSelectedEraId(eraId);
    setIsDirectoryOpen(false);
    closeFolio();
  }

  function openEraOverview(eraId: EraId) {
    clearCluster();
    setSelectedEraId(eraId);
    setIsDirectoryOpen(false);
    setActiveInfluence(null);
    setIsFolioOpen(true);
  }

  function selectCluster(clusterId: string, locationId?: string, workId?: string, mapSide?: 'left' | 'right') {
    const cluster = CLUSTERS_BY_ID.get(clusterId);
    if (!cluster) return;
    const workOwner = workId && cluster.composers.find((composer) =>
      composer.works.some((work) => work.id === workId));
    const location = locationId ?? (workOwner ? workOwner.locationId : null) ?? null;

    if (selectedEraId !== 'all' && selectedEraId !== cluster.eraId) setSelectedEraId(cluster.eraId);
    if (entryFilter !== 'all' && !cluster.composers.some((composer) =>
      composer.works.some((work) => work.entryLevel === entryFilter))) setEntryFilter('all');

    setSelectedClusterId(clusterId);
    setActiveLocationId(location);
    setFocusWork(workId ? { id: workId } : null);
    setFocusRequest(mapSide ? null : { clusterId, locationId: location });
    setFolioSide(mapSide ?? 'right');
    setActiveInfluence(null);
    setIsDirectoryOpen(false);
    setIsFolioOpen(true);
  }

  function openGlossaryTerm(termId: GlossaryId) {
    setIsGlossaryIndexOpen(false);
    setActiveGlossaryTermId(termId);
  }

  function selectLocation(locationId: string | null) {
    setActiveLocationId(locationId);
    if (selectedClusterId && locationId) {
      setFocusRequest({ clusterId: selectedClusterId, locationId });
    }
  }

  function describeEndpoint(clusterId: string, locationId?: string) {
    const cluster = CLUSTERS_BY_ID.get(clusterId);
    if (!cluster) return '';
    const location = cluster.locations.find((place) => place.id === locationId) ??
      cluster.locations.find((place) => place.primary) ?? cluster.locations[0];
    return `${location.name}（${ERAS_BY_ID.get(cluster.eraId)?.shortTitle}）`;
  }

  const listenedCount = progress.state.listenedWorkIds.length;
  const displayedEra = guide ? guideEra : selectedEra;
  const displayedInfluence = guide ? guideInfluence : activeInfluence;
  const folioProps = {
    allClusters: ALL_CLUSTERS, eras: ERAS, influences: INFLUENCE_LINKS,
    onSelectLocationId: selectLocation, onToggleExpand: () => setIsFolioExpanded(!isFolioExpanded),
    onClose: closeFolio, onSelectCluster: selectCluster, onOpenGlossary: openGlossaryTerm,
    onShowInfluence: setActiveInfluence, progress,
  };
  const showEmptyMap = visibleClusters.length === 0 && !activeInfluence;

  return (
    <div className={`atlas-shell${isReadingFocused && !guide ? ' is-reading-focused' : ''}`}>
      <SearchFilterBar
        clusters={ALL_CLUSTERS}
        eras={ERAS}
        activePathway={activePathway}
        entryFilter={entryFilter}
        onChangeEntryFilter={setEntryFilter}
        onSelectWork={(clusterId, workId, locationId) => selectCluster(clusterId, locationId, workId)}
        onSelectCluster={selectCluster}
        onOpenPathways={() => setIsPathwayDrawerOpen(true)}
        onOpenGlossaryIndex={() => { setActiveGlossaryTermId(null); setIsGlossaryIndexOpen(true); }}
        onOpenNotesExport={() => setIsNotesExportOpen(true)}
        onOpenWelcomeGuide={() => setGuide({ mode: 'manual', step: 0, showInfluence: false })}
        autoShowGuide={guideAutoEnabled}
        onToggleAutoShowGuide={(autoShow) => updateGuidePreference({ dismissed: false, autoShow })}
        onClearPathway={() => setActivePathwayId(null)}
        listenedCount={listenedCount}
      />

      <div className={`atlas-context ${displayedInfluence ? 'atlas-context-link' :
        displayedEra ? 'atlas-context-era' : 'atlas-context-home'}`}>
        {displayedInfluence ? (
          <>
            <div className="atlas-context-title">
              <p className="atlas-context-kicker">
                {describeEndpoint(displayedInfluence.fromClusterId, displayedInfluence.fromLocationId)} → {describeEndpoint(displayedInfluence.toClusterId, displayedInfluence.toLocationId)}
              </p>
              <h1>{displayedInfluence.label}</h1>
            </div>
            <button type="button" className="atlas-button atlas-button-primary" onClick={() => setActiveInfluence(null)}>
              <ArrowLeft size={17} /> 返回卷轴
            </button>
          </>
        ) : (
          <>
            <div className="atlas-context-title">
              <h1>{displayedEra?.title ?? '世界音乐史舆图'}</h1>
              {displayedEra && <p className="atlas-context-kicker">{displayedEra.periodLabel}</p>}
              {!displayedEra && (
                <p className="atlas-context-guide">选择地图坐标，或沿下方时间轴探索。</p>
              )}
            </div>
            <div className="atlas-context-actions">
              <button type="button" data-tour="era-overview-btn" className="atlas-button atlas-button-primary"
                onClick={() => openEraOverview(displayedEra?.id ?? 'era-01')}>
                {displayedEra ? <BookOpen size={17} /> : null}
                {displayedEra ? '阅读时代导读' : '从上古礼乐开始'}
                {!displayedEra && <ArrowRight size={17} />}
              </button>
              <button type="button" className="atlas-button atlas-directory-toggle"
                aria-expanded={isDirectoryOpen} onClick={() => setIsDirectoryOpen(!isDirectoryOpen)}>
                <List size={17} /> 聚落目录
              </button>
            </div>
          </>
        )}
      </div>

      {!guide && activePathway && pathwaySummary && !activeInfluence && (
        <div className="atlas-pathway-bar" role="region" aria-label="当前主题路线进度">
          <div className="atlas-pathway-bar-info">
            <span
              className="atlas-pathway-bar-dot"
              style={{ backgroundColor: activePathway.accentColor }}
              aria-hidden="true"
            />
            <span>专题路线</span>
            <strong>{activePathway.title}</strong>
            <span className="atlas-pathway-bar-progress">
              已聆 {pathwaySummary.listened} / {pathwaySummary.total}
            </span>
          </div>
          <div className="atlas-pathway-bar-actions">
            {pathwaySummary.nextStep && (
              <button
                type="button"
                className="atlas-button atlas-pathway-bar-next"
                onClick={() => selectCluster(pathwaySummary.nextStep!.clusterId, undefined, pathwaySummary.nextStep!.workId)}
              >
                <span>
                  {pathwaySummary.completed ? '重温首站' : '下一站'}
                  {pathwaySummary.nextWorkTitle ? `：${pathwaySummary.nextWorkTitle}` : ''}
                </span>
                <ArrowRight size={14} />
              </button>
            )}
            <button
              type="button"
              className="atlas-button"
              onClick={() => setIsPathwayDrawerOpen(true)}
            >
              <Route size={14} /> 站目
            </button>
            <button
              type="button"
              className="atlas-button"
              aria-label="退出主题路线"
              onClick={() => setActivePathwayId(null)}
            >
              <X size={14} /> 退出
            </button>
          </div>
        </div>
      )}

      <main className="atlas-workspace">
        <div className="absolute inset-0" hidden={Boolean(guide)}>
          <MapCanvas clusters={visibleClusters} allClusters={ALL_CLUSTERS} eras={ERAS}
            selectedClusterId={selectedClusterId} activeLocationId={activeLocationId}
            focusRequest={focusRequest}
            folioSide={shouldRenderFolio && !activeInfluence ? folioSide : null}
            influence={activeInfluence}
            pathwayClusterIds={pathwayClusterIds}
            onSelectCluster={(clusterId, locationId, side) => selectCluster(
              clusterId, locationId, undefined, activeInfluence ? undefined : side,
            )}
          />

          {showEmptyMap && (
            <div className="atlas-empty-map">
              <MapPin size={24} />
              <p>{eraClusters.length ? '当前筛选没有匹配的聚落' : '本时代的聚落卷册筹备中'}</p>
              {eraClusters.length ? (
                <button type="button" onClick={() => setEntryFilter('all')}>清除筛选</button>
              ) : (
                <button type="button" onClick={() => selectEra('all')}>返回全史地图</button>
              )}
            </div>
          )}

          {shouldRenderFolio && (
            <div className={`atlas-folio-dock atlas-folio-${folioSide} ${isFolioExpanded ? 'is-expanded' : ''}`}
              hidden={Boolean(activeInfluence)}>
              <ReadingFolio {...folioProps} era={selectedEra} cluster={selectedCluster}
                activeLocationId={activeLocationId} focusWork={focusWork}
                isExpanded={isFolioExpanded} activeInfluence={activeInfluence} />
            </div>
          )}
        </div>

        {guide && (
          <div className="absolute inset-0">
            <MapCanvas clusters={guideEra ? GUIDE_CLUSTERS : ALL_CLUSTERS} allClusters={ALL_CLUSTERS}
              eras={ERAS} selectedClusterId={guideConnections ? GUIDE_CLUSTER?.id ?? null : null}
              activeLocationId={guideConnections ? GUIDE_LOCATION : null}
              focusRequest={null} folioSide={guideFolio ? 'right' : null} influence={guideInfluence}
              fitClusterId={guideConnections ? GUIDE_CLUSTER?.id : undefined} onSelectCluster={selectCluster} />
            {guideFolio && (
              <div data-tour="folio" className="atlas-folio-dock atlas-folio-right">
                <ReadingFolio {...folioProps} era={GUIDE_ERA} cluster={GUIDE_CLUSTER}
                  activeLocationId={null} focusWork={guideStep === 'work' ? GUIDE_WORK : null}
                  isExpanded={false} activeInfluence={null} />
              </div>
            )}
          </div>
        )}

        {!guide && isDirectoryOpen && !activeInfluence && !isReadingFocused && (
          <section className="atlas-directory" aria-label="聚落目录" onKeyDown={(event) => {
            if (event.key === 'Escape') setIsDirectoryOpen(false);
          }}>
            <header>
              <h2>聚落目录 <small>{visibleClusters.length}</small></h2>
              <button type="button" className="atlas-icon" aria-label="关闭聚落目录" onClick={() => setIsDirectoryOpen(false)}><X size={20} /></button>
            </header>
            {visibleClusters.length === 0 && <p className="atlas-directory-empty">当前没有可阅读的聚落。</p>}
            {ERAS.map((era) => {
              const items = visibleClusters.filter((cluster) => cluster.eraId === era.id);
              if (!items.length) return null;
              return (
                <div className="atlas-directory-section" key={era.id}>
                  <h3>{era.shortTitle}</h3>
                  {items.map((cluster) => (
                    <button key={cluster.id} type="button" className="atlas-place-row" onClick={() => selectCluster(cluster.id)}>
                      <span><strong>{cluster.title}</strong><small>{cluster.locations.map((place) => place.name).join(' · ')}</small></span>
                      <ArrowUpRight size={16} />
                    </button>
                  ))}
                </div>
              );
            })}
          </section>
        )}
      </main>

      <TimelineScrubber eras={ERAS} allClusters={ALL_CLUSTERS} selectedEraId={displayedEra?.id ?? 'all'}
        onSelectEra={selectEra} />

      <PathwayDrawer
        isOpen={isPathwayDrawerOpen}
        onClose={() => setIsPathwayDrawerOpen(false)}
        pathways={CURATED_PATHWAYS}
        activePathwayId={activePathwayId}
        onSelectPathway={(id) => setActivePathwayId(id)}
        clusters={ALL_CLUSTERS}
        listenedWorkIds={progress.state.listenedWorkIds}
        onJumpToWork={(clusterId, workId) => {
          selectCluster(clusterId, undefined, workId);
          setIsPathwayDrawerOpen(false);
        }}
      />

      <GlossaryModal activeTermId={activeGlossaryTermId} isIndexOpen={isGlossaryIndexOpen}
        onSelectTerm={setActiveGlossaryTermId}
        onClose={() => { setActiveGlossaryTermId(null); setIsGlossaryIndexOpen(false); }}
      />

      <NotesExportModal isOpen={isNotesExportOpen} onClose={() => setIsNotesExportOpen(false)}
        clusters={ALL_CLUSTERS} eras={ERAS} progress={progress}
      />

      {guide && (
        <WelcomeGuideModal
          stepIndex={guide.step}
          onChangeStep={(step) => setGuide({ ...guide, step, showInfluence: false })}
          onClose={closeGuide}
          suppressAutoShowByDefault={guideSuppressDefault}
          canShowInfluenceDemo={Boolean(GUIDE_LINK)}
          isInfluenceDemoActive={Boolean(guideInfluence)}
          onToggleInfluenceDemo={() => setGuide({ ...guide, showInfluence: !guide.showInfluence })}
          stats={ATLAS_STATS}
          onStartStarterPathway={STARTER_PATHWAY ? startGuidePathway : undefined}
        />
      )}
    </div>
  );
}

export default App;
