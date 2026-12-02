import type { GlossaryId } from '../data/glossary-ids';

export type EraId =
  | 'era-01'
  | 'era-02'
  | 'era-03'
  | 'era-04'
  | 'era-05'
  | 'era-06'
  | 'era-07'
  | 'era-08'
  | 'era-09'
  | 'era-10';

export type RegionGroup =
  | 'east-asia'
  | 'europe'
  | 'south-asia'
  | 'middle-east-central-asia'
  | 'southeast-asia'
  | 'americas'
  | 'global';

export type EntryLevel = 'beginner' | 'intermediate' | 'deep';

export type DiagramId =
  | 'tuning-comparison'
  | 'pentatonic-modes'
  | 'fugue-voices'
  | 'sonata-form'
  | 'guqin-harmonics'
  | 'raga-tala-cycle'
  | 'whole-tone-scale'
  | 'twelve-tone-row'
  | 'jazz-ii-v-i'
  | 'minimalist-phasing';

export interface EraParallelEvent {
  region: string;
  headline: string;
  detail: string;
}

export interface Era {
  id: EraId;
  order: number;
  title: string;
  shortTitle: string;
  titleEn: string;
  periodLabel: string;
  startYear: number;
  endYear: number;
  timelineWeight: number;
  accentColor: string;
  summary: string;
  zeitgeist: string;
  theoryBreakthrough: {
    title: string;
    explanation: string;
    glossaryRefs: GlossaryId[];
  };
  globalParallels: EraParallelEvent[];
}

export interface ClusterLocation {
  id: string;
  name: string;
  nameEn: string;
  coordinates: [number, number]; // [longitude, latitude]
  role?: string;
  primary?: boolean;
}

export interface TheorySpotlight {
  title: string;
  subtitle: string;
  intuitiveAnalogy: string;
  coreMechanics: string;
  listeningTakeaway: string;
  glossaryRefs: GlossaryId[];
  diagramId?: DiagramId;
}

export interface ReferenceRecording {
  performer: string;
  year?: string;
  note: string;
}

/**
 * 6 tailored listening guide archetypes so every tradition is presented
 * with musicological honesty instead of a one-size-fits-all template.
 */
export type ListeningGuide =
  | {
      mode: 'scored-classical';
      catalogNo?: string;
      formOverview: string;
      listeningCues: { section: string; cue: string }[];
      referenceRecordings: ReferenceRecording[];
    }
  | {
      mode: 'reconstruction';
      sourceArtifact: string;
      reconstructionNote: string;
      competingEditions: {
        scholarOrPerformer: string;
        approach: string;
        sonicCharacter: string;
      }[];
      crossVersionAnchors: { focus: string; cue: string }[];
      anchoredRecommendation: {
        edition: string;
        searchTip: string;
      };
    }
  | {
      mode: 'living-tradition';
      notationAndTransmission: string;
      schoolComparisons: {
        schoolOrMaster: string;
        character: string;
      }[];
      aestheticAnchors: { dimension: string; cue: string }[];
      referenceMasters: ReferenceRecording[];
    }
  | {
      mode: 'modal-improvisation';
      modalFramework: string;
      rhythmicCycle: string;
      improvisationArc: { stage: string; description: string }[];
      anchoredRecordings: {
        performer: string;
        albumOrConcert: string;
        year?: string;
        cue: string;
      }[];
    }
  | {
      mode: 'stage-vocal';
      dramaticSetting: string;
      vocalForces: string;
      textAndMusicCues: {
        moment: string;
        cue: string;
        lyricEssence?: string;
      }[];
      referenceProductions: ReferenceRecording[];
    }
  | {
      mode: 'soundscape-studio';
      sonicConcept: string;
      listeningPosture: string;
      soundscapeCues: { layer: string; cue: string }[];
      referenceEditions: ReferenceRecording[];
    };

export interface Work {
  id: string;
  title: string;
  originalTitle?: string;
  yearLabel: string;
  duration: string;
  instrumentation: string;
  entryLevel: EntryLevel;
  moodTags: string[];
  story: string;
  theoryHighlight: {
    concept: string;
    explanation: string;
    glossaryRefs: GlossaryId[];
  };
  listeningGuide: ListeningGuide;
  searchQuery: string;
}

export interface Composer {
  id: string;
  name: string;
  originalName?: string;
  lifespan: string;
  locationId?: string; // Links composer to a specific geographic hub in multi-location clusters
  epithet: string;
  bio: string;
  styleDNA: string[];
  mediaKey?: string;
  fallbackMotif?: 'guqin' | 'lyre' | 'organ' | 'violin' | 'piano' | 'baton' | 'brass' | 'lute' | 'drum' | 'synth' | 'scroll';
  works: Work[];
}

export interface Cluster {
  id: string;
  eraId: EraId;
  title: string;
  subtitle: string;
  regionLabel: string;
  regionGroup: RegionGroup;
  periodLabel: string;
  locations: ClusterLocation[];
  multiLocationNote?: string; // Explains why these geographic hubs are paired as one musical constellation
  historicalNarrative: string;
  culturalSoil: string;
  signatureInstruments: string[];
  theorySpotlight: TheorySpotlight;
  mediaKey?: string;
  fallbackMotif: 'guqin' | 'lyre' | 'organ' | 'violin' | 'piano' | 'baton' | 'brass' | 'lute' | 'drum' | 'synth' | 'scroll';
  composers: Composer[];
}

export interface GlossaryTerm {
  id: GlossaryId;
  term: string;
  termEn?: string;
  category: 'tuning' | 'form' | 'texture' | 'rhythm' | 'instrument' | 'aesthetic' | 'notation';
  oneLiner: string;
  explanation: string;
  listeningExample: string;
  diagramId?: DiagramId;
}

export interface InfluenceLink {
  id: string;
  fromClusterId: string;
  toClusterId: string;
  fromLocationId?: string;
  toLocationId?: string;
  label: string;
  narrative: string;
  kind: 'lineage' | 'cross-cultural' | 'rebellion';
}

export interface PathwayStep {
  workId: string;
  clusterId: string;
  bridgeNote: string;
}

export interface CuratedPathway {
  id: string;
  title: string;
  subtitle: string;
  estimatedTime: string;
  difficulty: EntryLevel;
  description: string;
  accentColor: string;
  steps: PathwayStep[];
}

export interface MediaManifestEntry {
  url: string;
  caption: string;
  credit: string;
  license: string;
  sourcePage: string;
  substitute?: true;
}

export type MediaManifest = Record<string, MediaManifestEntry>;

export interface UserProgressState {
  listenedWorkIds: string[];
  favoriteWorkIds: string[];
  notesByWorkId: Record<string, string>;
  updatedAt: string;
}
