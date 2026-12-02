import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeAndValidateLicense, rasterExtension } from './fetch-wikimedia-assets.mjs';

import { ALL_CLUSTERS } from '../src/data/clusters/index';
import { ERAS } from '../src/data/eras';
import { GLOSSARY } from '../src/data/glossary';
import { GLOSSARY_IDS } from '../src/data/glossary-ids';
import { INFLUENCE_LINKS } from '../src/data/influences';
import { CURATED_PATHWAYS } from '../src/data/pathways';
import type {
  Cluster,
  Composer,
  DiagramId,
  EntryLevel,
  InfluenceLink,
  ListeningGuide,
  MediaManifest,
  RegionGroup,
  Work,
} from '../src/types/music';

const VALID_ENTRY_LEVELS = new Set<EntryLevel>(['beginner', 'intermediate', 'deep']);
const VALID_REGION_GROUPS = new Set<RegionGroup>([
  'east-asia',
  'europe',
  'south-asia',
  'middle-east-central-asia',
  'southeast-asia',
  'americas',
  'global',
]);
const VALID_DIAGRAM_IDS = new Set<DiagramId>([
  'tuning-comparison',
  'pentatonic-modes',
  'fugue-voices',
  'sonata-form',
  'guqin-harmonics',
  'raga-tala-cycle',
  'whole-tone-scale',
  'twelve-tone-row',
  'jazz-ii-v-i',
  'minimalist-phasing',
]);
const VALID_MOTIFS = new Set<Cluster['fallbackMotif']>([
  'guqin',
  'lyre',
  'organ',
  'violin',
  'piano',
  'baton',
  'brass',
  'lute',
  'drum',
  'synth',
  'scroll',
]);
const VALID_GLOSSARY_CATEGORIES = new Set([
  'tuning',
  'form',
  'texture',
  'rhythm',
  'instrument',
  'aesthetic',
  'notation',
]);
const VALID_INFLUENCE_KINDS = new Set<InfluenceLink['kind']>([
  'lineage',
  'cross-cultural',
  'rebellion',
]);

const ALL_LISTENING_MODES = [
  'scored-classical',
  'reconstruction',
  'living-tradition',
  'modal-improvisation',
  'stage-vocal',
  'soundscape-studio',
] as const;

type ListeningMode = (typeof ALL_LISTENING_MODES)[number];

const errors: string[] = [];
const warnings: string[] = [];

function addError(scope: string, message: string): void {
  errors.push(`[${scope}] ${message}`);
}

function addWarning(scope: string, message: string): void {
  warnings.push(`[${scope}] ${message}`);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function displayWidth(str: string): number {
  let width = 0;
  for (const ch of str) {
    const code = ch.codePointAt(0) ?? 0;
    // Wide CJK / fullwidth characters occupy 2 monospace columns
    const isWide =
      (code >= 0x1100 && code <= 0x115f) ||
      (code >= 0x2e80 && code <= 0xa4cf) ||
      (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xfe10 && code <= 0xfe6f) ||
      (code >= 0xff00 && code <= 0xff60) ||
      (code >= 0xffe0 && code <= 0xffe6);
    width += isWide ? 2 : 1;
  }
  return width;
}

function padDisplayEnd(str: string, targetWidth: number): string {
  const gap = targetWidth - displayWidth(str);
  return gap > 0 ? str + ' '.repeat(gap) : str;
}

function checkReferenceRecordings(
  scope: string,
  fieldName: string,
  items: unknown,
  minCount: number,
): void {
  if (!Array.isArray(items)) {
    addError(scope, `${fieldName} must be an array`);
    return;
  }
  if (items.length < minCount) {
    addError(scope, `${fieldName} must have at least ${minCount} item(s), got ${items.length}`);
  }
  items.forEach((item, index) => {
    if (!item || typeof item !== 'object') {
      addError(scope, `${fieldName}[${index}] must be an object`);
      return;
    }
    const rec = item as Record<string, unknown>;
    if (!isNonEmptyString(rec.performer)) {
      addError(scope, `${fieldName}[${index}].performer must be a non-empty string`);
    }
    if (!isNonEmptyString(rec.note)) {
      addError(scope, `${fieldName}[${index}].note must be a non-empty string`);
    }
    if (rec.year !== undefined && !isNonEmptyString(rec.year)) {
      addError(scope, `${fieldName}[${index}].year, when provided, must be a non-empty string`);
    }
  });
}

function validateListeningGuide(
  work: Work,
  scope: string,
  modeCounts: Record<ListeningMode, number>,
): void {
  const guide = work.listeningGuide as ListeningGuide | undefined;
  if (!guide || typeof guide !== 'object') {
    addError(scope, 'missing listeningGuide object');
    return;
  }

  switch (guide.mode) {
    case 'scored-classical': {
      modeCounts['scored-classical'] += 1;
      if (!isNonEmptyString(guide.formOverview)) {
        addError(scope, 'scored-classical.formOverview must be a non-empty string');
      }
      if (!Array.isArray(guide.listeningCues) || guide.listeningCues.length < 2) {
        addError(
          scope,
          `scored-classical.listeningCues must have length >= 2, got ${
            Array.isArray(guide.listeningCues) ? guide.listeningCues.length : 'non-array'
          }`,
        );
      } else {
        guide.listeningCues.forEach((cue, i) => {
          if (!isNonEmptyString(cue?.section)) {
            addError(scope, `scored-classical.listeningCues[${i}].section is empty`);
          }
          if (!isNonEmptyString(cue?.cue)) {
            addError(scope, `scored-classical.listeningCues[${i}].cue is empty`);
          }
        });
      }
      checkReferenceRecordings(scope, 'scored-classical.referenceRecordings', guide.referenceRecordings, 1);
      break;
    }

    case 'reconstruction': {
      modeCounts.reconstruction += 1;
      if (!isNonEmptyString(guide.sourceArtifact)) {
        addError(scope, 'reconstruction.sourceArtifact must be a non-empty string');
      }
      if (!isNonEmptyString(guide.reconstructionNote)) {
        addError(scope, 'reconstruction.reconstructionNote must be a non-empty string');
      }
      if (!Array.isArray(guide.competingEditions) || guide.competingEditions.length < 2) {
        addError(
          scope,
          `reconstruction.competingEditions must have length >= 2, got ${
            Array.isArray(guide.competingEditions) ? guide.competingEditions.length : 'non-array'
          }`,
        );
      } else {
        guide.competingEditions.forEach((ed, i) => {
          if (!isNonEmptyString(ed?.scholarOrPerformer)) {
            addError(scope, `reconstruction.competingEditions[${i}].scholarOrPerformer is empty`);
          }
          if (!isNonEmptyString(ed?.approach)) {
            addError(scope, `reconstruction.competingEditions[${i}].approach is empty`);
          }
          if (!isNonEmptyString(ed?.sonicCharacter)) {
            addError(scope, `reconstruction.competingEditions[${i}].sonicCharacter is empty`);
          }
        });
      }
      if (!Array.isArray(guide.crossVersionAnchors) || guide.crossVersionAnchors.length < 2) {
        addError(
          scope,
          `reconstruction.crossVersionAnchors must have length >= 2, got ${
            Array.isArray(guide.crossVersionAnchors) ? guide.crossVersionAnchors.length : 'non-array'
          }`,
        );
      } else {
        guide.crossVersionAnchors.forEach((anchor, i) => {
          if (!isNonEmptyString(anchor?.focus)) {
            addError(scope, `reconstruction.crossVersionAnchors[${i}].focus is empty`);
          }
          if (!isNonEmptyString(anchor?.cue)) {
            addError(scope, `reconstruction.crossVersionAnchors[${i}].cue is empty`);
          }
        });
      }
      if (!guide.anchoredRecommendation || typeof guide.anchoredRecommendation !== 'object') {
        addError(scope, 'reconstruction.anchoredRecommendation is missing');
      } else {
        if (!isNonEmptyString(guide.anchoredRecommendation.edition)) {
          addError(scope, 'reconstruction.anchoredRecommendation.edition is empty');
        }
        if (!isNonEmptyString(guide.anchoredRecommendation.searchTip)) {
          addError(scope, 'reconstruction.anchoredRecommendation.searchTip is empty');
        }
      }
      break;
    }

    case 'living-tradition': {
      modeCounts['living-tradition'] += 1;
      if (!isNonEmptyString(guide.notationAndTransmission)) {
        addError(scope, 'living-tradition.notationAndTransmission must be a non-empty string');
      }
      if (!Array.isArray(guide.schoolComparisons) || guide.schoolComparisons.length < 1) {
        addError(
          scope,
          `living-tradition.schoolComparisons must have length >= 1, got ${
            Array.isArray(guide.schoolComparisons) ? guide.schoolComparisons.length : 'non-array'
          }`,
        );
      } else {
        guide.schoolComparisons.forEach((sc, i) => {
          if (!isNonEmptyString(sc?.schoolOrMaster)) {
            addError(scope, `living-tradition.schoolComparisons[${i}].schoolOrMaster is empty`);
          }
          if (!isNonEmptyString(sc?.character)) {
            addError(scope, `living-tradition.schoolComparisons[${i}].character is empty`);
          }
        });
      }
      if (!Array.isArray(guide.aestheticAnchors) || guide.aestheticAnchors.length < 2) {
        addError(
          scope,
          `living-tradition.aestheticAnchors must have length >= 2, got ${
            Array.isArray(guide.aestheticAnchors) ? guide.aestheticAnchors.length : 'non-array'
          }`,
        );
      } else {
        guide.aestheticAnchors.forEach((anchor, i) => {
          if (!isNonEmptyString(anchor?.dimension)) {
            addError(scope, `living-tradition.aestheticAnchors[${i}].dimension is empty`);
          }
          if (!isNonEmptyString(anchor?.cue)) {
            addError(scope, `living-tradition.aestheticAnchors[${i}].cue is empty`);
          }
        });
      }
      checkReferenceRecordings(scope, 'living-tradition.referenceMasters', guide.referenceMasters, 1);
      break;
    }

    case 'modal-improvisation': {
      modeCounts['modal-improvisation'] += 1;
      if (!isNonEmptyString(guide.modalFramework)) {
        addError(scope, 'modal-improvisation.modalFramework must be a non-empty string');
      }
      if (!isNonEmptyString(guide.rhythmicCycle)) {
        addError(scope, 'modal-improvisation.rhythmicCycle must be a non-empty string');
      }
      if (!Array.isArray(guide.improvisationArc) || guide.improvisationArc.length < 2) {
        addError(
          scope,
          `modal-improvisation.improvisationArc must have length >= 2, got ${
            Array.isArray(guide.improvisationArc) ? guide.improvisationArc.length : 'non-array'
          }`,
        );
      } else {
        guide.improvisationArc.forEach((step, i) => {
          if (!isNonEmptyString(step?.stage)) {
            addError(scope, `modal-improvisation.improvisationArc[${i}].stage is empty`);
          }
          if (!isNonEmptyString(step?.description)) {
            addError(scope, `modal-improvisation.improvisationArc[${i}].description is empty`);
          }
        });
      }
      if (!Array.isArray(guide.anchoredRecordings) || guide.anchoredRecordings.length < 1) {
        addError(
          scope,
          `modal-improvisation.anchoredRecordings must have length >= 1, got ${
            Array.isArray(guide.anchoredRecordings) ? guide.anchoredRecordings.length : 'non-array'
          }`,
        );
      } else {
        guide.anchoredRecordings.forEach((rec, i) => {
          if (!isNonEmptyString(rec?.performer)) {
            addError(scope, `modal-improvisation.anchoredRecordings[${i}].performer is empty`);
          }
          if (!isNonEmptyString(rec?.albumOrConcert)) {
            addError(scope, `modal-improvisation.anchoredRecordings[${i}].albumOrConcert is empty`);
          }
          if (!isNonEmptyString(rec?.cue)) {
            addError(scope, `modal-improvisation.anchoredRecordings[${i}].cue is empty`);
          }
        });
      }
      break;
    }

    case 'stage-vocal': {
      modeCounts['stage-vocal'] += 1;
      if (!isNonEmptyString(guide.dramaticSetting)) {
        addError(scope, 'stage-vocal.dramaticSetting must be a non-empty string');
      }
      if (!isNonEmptyString(guide.vocalForces)) {
        addError(scope, 'stage-vocal.vocalForces must be a non-empty string');
      }
      if (!Array.isArray(guide.textAndMusicCues) || guide.textAndMusicCues.length < 2) {
        addError(
          scope,
          `stage-vocal.textAndMusicCues must have length >= 2, got ${
            Array.isArray(guide.textAndMusicCues) ? guide.textAndMusicCues.length : 'non-array'
          }`,
        );
      } else {
        guide.textAndMusicCues.forEach((cue, i) => {
          if (!isNonEmptyString(cue?.moment)) {
            addError(scope, `stage-vocal.textAndMusicCues[${i}].moment is empty`);
          }
          if (!isNonEmptyString(cue?.cue)) {
            addError(scope, `stage-vocal.textAndMusicCues[${i}].cue is empty`);
          }
        });
      }
      checkReferenceRecordings(scope, 'stage-vocal.referenceProductions', guide.referenceProductions, 1);
      break;
    }

    case 'soundscape-studio': {
      modeCounts['soundscape-studio'] += 1;
      if (!isNonEmptyString(guide.sonicConcept)) {
        addError(scope, 'soundscape-studio.sonicConcept must be a non-empty string');
      }
      if (!isNonEmptyString(guide.listeningPosture)) {
        addError(scope, 'soundscape-studio.listeningPosture must be a non-empty string');
      }
      if (!Array.isArray(guide.soundscapeCues) || guide.soundscapeCues.length < 2) {
        addError(
          scope,
          `soundscape-studio.soundscapeCues must have length >= 2, got ${
            Array.isArray(guide.soundscapeCues) ? guide.soundscapeCues.length : 'non-array'
          }`,
        );
      } else {
        guide.soundscapeCues.forEach((cue, i) => {
          if (!isNonEmptyString(cue?.layer)) {
            addError(scope, `soundscape-studio.soundscapeCues[${i}].layer is empty`);
          }
          if (!isNonEmptyString(cue?.cue)) {
            addError(scope, `soundscape-studio.soundscapeCues[${i}].cue is empty`);
          }
        });
      }
      checkReferenceRecordings(scope, 'soundscape-studio.referenceEditions', guide.referenceEditions, 1);
      break;
    }

    default: {
      const unknownMode = (guide as { mode?: unknown }).mode;
      addError(scope, `unrecognized listeningGuide.mode: ${String(unknownMode)}`);
    }
  }
}

function validateGlossaryRefs(
  scope: string,
  refs: unknown,
  validGlossaryIds: Set<string>,
): void {
  if (!Array.isArray(refs) || refs.length === 0) {
    addError(scope, 'glossaryRefs must be a non-empty array');
    return;
  }
  const seen = new Set<string>();
  for (const ref of refs) {
    if (!isNonEmptyString(ref)) {
      addError(scope, 'glossaryRefs contains an empty/non-string reference');
      continue;
    }
    if (!validGlossaryIds.has(ref) || !(ref in GLOSSARY)) {
      addError(scope, `glossaryRef "${ref}" does not exist in GLOSSARY`);
    }
    if (seen.has(ref)) {
      addWarning(scope, `duplicate glossaryRef "${ref}"`);
    }
    seen.add(ref);
  }
}

function main(): void {
  // -------------------------------------------------------------------------
  // 1. Glossary Integrity (all 60 GLOSSARY_IDS exist in GLOSSARY)
  // -------------------------------------------------------------------------
  const glossaryIdSet = new Set<string>();
  const EXPECTED_GLOSSARY_COUNT = 60;

  if (GLOSSARY_IDS.length !== EXPECTED_GLOSSARY_COUNT) {
    addError(
      'glossary',
      `expected ${EXPECTED_GLOSSARY_COUNT} GLOSSARY_IDS, found ${GLOSSARY_IDS.length}`,
    );
  }

  for (const id of GLOSSARY_IDS) {
    if (!isNonEmptyString(id)) {
      addError('glossary', 'GLOSSARY_IDS contains an empty ID');
      continue;
    }
    if (glossaryIdSet.has(id)) {
      addError('glossary', `duplicate ID in GLOSSARY_IDS: "${id}"`);
    }
    glossaryIdSet.add(id);

    const entry = GLOSSARY[id];
    if (!entry) {
      addError('glossary', `GLOSSARY is missing entry for GLOSSARY_ID "${id}"`);
      continue;
    }
    if (entry.id !== id) {
      addError('glossary', `GLOSSARY["${id}"].id mismatch: got "${entry.id}"`);
    }
    if (!isNonEmptyString(entry.term)) {
      addError(`glossary:${id}`, 'term is empty');
    }
    if (!isNonEmptyString(entry.oneLiner)) {
      addError(`glossary:${id}`, 'oneLiner is empty');
    }
    if (!isNonEmptyString(entry.explanation)) {
      addError(`glossary:${id}`, 'explanation is empty');
    }
    if (!isNonEmptyString(entry.listeningExample)) {
      addError(`glossary:${id}`, 'listeningExample is empty');
    }
    if (!VALID_GLOSSARY_CATEGORIES.has(entry.category)) {
      addError(`glossary:${id}`, `invalid category "${String(entry.category)}"`);
    }
    if (entry.diagramId !== undefined && !VALID_DIAGRAM_IDS.has(entry.diagramId)) {
      addError(`glossary:${id}`, `invalid diagramId "${String(entry.diagramId)}"`);
    }
  }

  for (const key of Object.keys(GLOSSARY)) {
    if (!glossaryIdSet.has(key)) {
      addError('glossary', `GLOSSARY contains extra key "${key}" not listed in GLOSSARY_IDS`);
    }
  }

  // -------------------------------------------------------------------------
  // 2. Eras Integrity
  // -------------------------------------------------------------------------
  const eraIdSet = new Set<string>();
  const eraOrderSet = new Set<number>();

  for (const era of ERAS) {
    const scope = `era:${era.id}`;
    if (!isNonEmptyString(era.id)) {
      addError('eras', 'era has empty id');
    } else if (eraIdSet.has(era.id)) {
      addError(scope, `duplicate era id "${era.id}"`);
    }
    eraIdSet.add(era.id);

    if (eraOrderSet.has(era.order)) {
      addError(scope, `duplicate era order ${era.order}`);
    }
    eraOrderSet.add(era.order);

    if (era.startYear > era.endYear) {
      addError(scope, `startYear (${era.startYear}) > endYear (${era.endYear})`);
    }
    if (!isNonEmptyString(era.title) || !isNonEmptyString(era.summary)) {
      addError(scope, 'era title or summary is empty');
    }
    if (!era.theoryBreakthrough || !isNonEmptyString(era.theoryBreakthrough.title)) {
      addError(scope, 'era theoryBreakthrough is incomplete');
    } else {
      validateGlossaryRefs(
        `${scope}.theoryBreakthrough`,
        era.theoryBreakthrough.glossaryRefs,
        glossaryIdSet,
      );
    }
    if (!Array.isArray(era.globalParallels) || era.globalParallels.length === 0) {
      addError(scope, 'era globalParallels must have at least 1 entry');
    } else {
      era.globalParallels.forEach((p, idx) => {
        if (!isNonEmptyString(p.region) || !isNonEmptyString(p.headline) || !isNonEmptyString(p.detail)) {
          addError(scope, `globalParallels[${idx}] has empty region, headline, or detail`);
        }
      });
    }
  }

  // -------------------------------------------------------------------------
  // 3. Clusters, Locations, Composers, Works & ListeningGuides
  // -------------------------------------------------------------------------
  const clusterIdSet = new Set<string>();
  const globalLocationIdSet = new Set<string>();
  const composerIdSet = new Set<string>();
  const workIdSet = new Set<string>();

  const clustersById = new Map<string, Cluster>();
  const clusterLocationIds = new Map<string, Set<string>>();
  const clusterWorkIds = new Map<string, Set<string>>();
  const workToClusterId = new Map<string, string>();
  const eraStats = new Map<
    string,
    { clusters: number; locations: number; composers: number; works: number }
  >();
  for (const era of ERAS) {
    eraStats.set(era.id, { clusters: 0, locations: 0, composers: 0, works: 0 });
  }

  const modeCounts: Record<ListeningMode, number> = {
    'scored-classical': 0,
    reconstruction: 0,
    'living-tradition': 0,
    'modal-improvisation': 0,
    'stage-vocal': 0,
    'soundscape-studio': 0,
  };

  let totalLocations = 0;
  let totalComposers = 0;
  let totalWorks = 0;
  const multiLocationClusters: { id: string; title: string; count: number }[] = [];
  const activeMediaKeys = new Set<string>();

  for (const cluster of ALL_CLUSTERS) {
    const scope = `cluster:${cluster.id}`;

    if (!isNonEmptyString(cluster.id)) {
      addError('clusters', 'cluster has empty id');
    } else if (clusterIdSet.has(cluster.id)) {
      addError(scope, `duplicate cluster id "${cluster.id}"`);
    }
    clusterIdSet.add(cluster.id);
    clustersById.set(cluster.id, cluster);

    if (!eraIdSet.has(cluster.eraId)) {
      addError(scope, `invalid eraId "${cluster.eraId}" (not found in ERAS)`);
    }

    if (!VALID_REGION_GROUPS.has(cluster.regionGroup)) {
      addError(scope, `invalid regionGroup "${String(cluster.regionGroup)}"`);
    }
    if (!VALID_MOTIFS.has(cluster.fallbackMotif)) {
      addError(scope, `invalid fallbackMotif "${String(cluster.fallbackMotif)}"`);
    }
    if (!isNonEmptyString(cluster.title) || !isNonEmptyString(cluster.historicalNarrative)) {
      addError(scope, 'missing title or historicalNarrative');
    }
    if (!Array.isArray(cluster.signatureInstruments) || cluster.signatureInstruments.length === 0) {
      addError(scope, 'signatureInstruments must be a non-empty array');
    }

    if (cluster.mediaKey) {
      if (activeMediaKeys.has(cluster.mediaKey)) {
        addWarning(scope, `duplicate mediaKey "${cluster.mediaKey}"`);
      }
      activeMediaKeys.add(cluster.mediaKey);
    }

    // Locations
    const localLocationIds = new Set<string>();
    clusterLocationIds.set(cluster.id, localLocationIds);

    if (!Array.isArray(cluster.locations) || cluster.locations.length === 0) {
      addError(scope, 'cluster must have at least one location');
    } else {
      let primaryCount = 0;
      for (const loc of cluster.locations) {
        const locScope = `${scope}/loc:${loc.id}`;
        if (!isNonEmptyString(loc.id)) {
          addError(scope, 'location has empty id');
        } else {
          if (localLocationIds.has(loc.id)) {
            addError(locScope, `duplicate location id within cluster "${cluster.id}"`);
          }
          if (globalLocationIdSet.has(loc.id)) {
            addError(locScope, `duplicate global location id "${loc.id}"`);
          }
          localLocationIds.add(loc.id);
          globalLocationIdSet.add(loc.id);
        }

        if (!isNonEmptyString(loc.name) || !isNonEmptyString(loc.nameEn)) {
          addError(locScope, 'location name or nameEn is empty');
        }

        if (!Array.isArray(loc.coordinates) || loc.coordinates.length !== 2) {
          addError(locScope, 'coordinates must be a [lon, lat] pair');
        } else {
          const [lon, lat] = loc.coordinates;
          if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
            addError(locScope, `invalid longitude ${String(lon)} (must be within [-180, 180])`);
          }
          if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
            addError(locScope, `invalid latitude ${String(lat)} (must be within [-90, 90])`);
          }
        }

        if (loc.primary) {
          primaryCount += 1;
        }
      }

      totalLocations += cluster.locations.length;

      if (cluster.locations.length > 1) {
        multiLocationClusters.push({
          id: cluster.id,
          title: cluster.title,
          count: cluster.locations.length,
        });
        if (primaryCount === 0) {
          addWarning(scope, 'multi-location cluster has no location marked primary: true');
        } else if (primaryCount > 1) {
          addWarning(scope, `multi-location cluster has ${primaryCount} locations marked primary: true`);
        }
        if (!isNonEmptyString(cluster.multiLocationNote)) {
          addWarning(scope, 'multi-location cluster is missing multiLocationNote');
        }
      }
    }

    // Theory spotlight
    if (!cluster.theorySpotlight) {
      addError(scope, 'missing theorySpotlight');
    } else {
      if (!isNonEmptyString(cluster.theorySpotlight.title)) {
        addError(`${scope}.theorySpotlight`, 'title is empty');
      }
      if (!isNonEmptyString(cluster.theorySpotlight.coreMechanics)) {
        addError(`${scope}.theorySpotlight`, 'coreMechanics is empty');
      }
      validateGlossaryRefs(
        `${scope}.theorySpotlight`,
        cluster.theorySpotlight.glossaryRefs,
        glossaryIdSet,
      );
      if (
        cluster.theorySpotlight.diagramId !== undefined &&
        !VALID_DIAGRAM_IDS.has(cluster.theorySpotlight.diagramId)
      ) {
        addError(
          `${scope}.theorySpotlight`,
          `invalid diagramId "${String(cluster.theorySpotlight.diagramId)}"`,
        );
      }
    }

    // Composers & works
    const localWorkIds = new Set<string>();
    clusterWorkIds.set(cluster.id, localWorkIds);

    if (!Array.isArray(cluster.composers) || cluster.composers.length === 0) {
      addError(scope, 'cluster must have at least one composer');
    } else {
      for (const composer of cluster.composers as Composer[]) {
        const compScope = `${scope}/composer:${composer.id}`;
        totalComposers += 1;

        if (!isNonEmptyString(composer.id)) {
          addError(scope, 'composer has empty id');
        } else if (composerIdSet.has(composer.id)) {
          addError(compScope, `duplicate composer id "${composer.id}"`);
        }
        composerIdSet.add(composer.id);

        if (!isNonEmptyString(composer.name) || !isNonEmptyString(composer.bio)) {
          addError(compScope, 'composer name or bio is empty');
        }
        if (!Array.isArray(composer.styleDNA) || composer.styleDNA.length === 0) {
          addError(compScope, 'composer.styleDNA must be a non-empty array');
        }

        if (composer.locationId !== undefined) {
          if (!isNonEmptyString(composer.locationId)) {
            addError(compScope, 'composer.locationId is empty string');
          } else if (!localLocationIds.has(composer.locationId)) {
            addError(
              compScope,
              `composer.locationId "${composer.locationId}" does not exist in cluster "${cluster.id}" locations (${[...localLocationIds].join(', ')})`,
            );
          }
        }

        if (composer.fallbackMotif !== undefined && !VALID_MOTIFS.has(composer.fallbackMotif)) {
          addError(compScope, `invalid fallbackMotif "${String(composer.fallbackMotif)}"`);
        }

        if (composer.mediaKey) {
          if (activeMediaKeys.has(composer.mediaKey)) {
            addWarning(compScope, `duplicate mediaKey "${composer.mediaKey}"`);
          }
          activeMediaKeys.add(composer.mediaKey);
        }

        if (!Array.isArray(composer.works) || composer.works.length === 0) {
          addError(compScope, 'composer must have at least one work');
        } else {
          for (const work of composer.works) {
            const workScope = `${compScope}/work:${work.id}`;
            totalWorks += 1;

            if (!isNonEmptyString(work.id)) {
              addError(compScope, 'work has empty id');
            } else {
              if (workIdSet.has(work.id)) {
                addError(workScope, `duplicate work id "${work.id}"`);
              }
              workIdSet.add(work.id);
              localWorkIds.add(work.id);
              workToClusterId.set(work.id, cluster.id);
            }

            if (!isNonEmptyString(work.title)) {
              addError(workScope, 'work.title is empty');
            }
            if (!isNonEmptyString(work.yearLabel)) {
              addError(workScope, 'work.yearLabel is empty');
            }
            if (!isNonEmptyString(work.duration)) {
              addError(workScope, 'work.duration is empty');
            }
            if (!isNonEmptyString(work.instrumentation)) {
              addError(workScope, 'work.instrumentation is empty');
            }
            if (!isNonEmptyString(work.story)) {
              addError(workScope, 'work.story is empty');
            }
            if (!isNonEmptyString(work.searchQuery)) {
              addError(workScope, 'work.searchQuery is empty');
            }
            if (!VALID_ENTRY_LEVELS.has(work.entryLevel)) {
              addError(workScope, `invalid entryLevel "${String(work.entryLevel)}"`);
            }
            if (!Array.isArray(work.moodTags) || work.moodTags.length === 0) {
              addError(workScope, 'moodTags must be a non-empty array');
            }

            if (!work.theoryHighlight) {
              addError(workScope, 'missing theoryHighlight');
            } else {
              if (!isNonEmptyString(work.theoryHighlight.concept)) {
                addError(`${workScope}.theoryHighlight`, 'concept is empty');
              }
              if (!isNonEmptyString(work.theoryHighlight.explanation)) {
                addError(`${workScope}.theoryHighlight`, 'explanation is empty');
              }
              validateGlossaryRefs(
                `${workScope}.theoryHighlight`,
                work.theoryHighlight.glossaryRefs,
                glossaryIdSet,
              );
            }

            validateListeningGuide(work, workScope, modeCounts);
          }
        }
      }
    }

    const stats = eraStats.get(cluster.eraId);
    if (stats) {
      stats.clusters += 1;
      stats.locations += cluster.locations.length;
      stats.composers += cluster.composers.length;
      stats.works += localWorkIds.size;
    }
  }

  // -------------------------------------------------------------------------
  // 4. Curated Pathways Integrity
  // -------------------------------------------------------------------------
  const pathwayIdSet = new Set<string>();
  let totalPathwaySteps = 0;
  let verifiedPathwaySteps = 0;
  let pendingPathwaySteps = 0;

  for (const pathway of CURATED_PATHWAYS) {
    const scope = `pathway:${pathway.id}`;
    if (!isNonEmptyString(pathway.id)) {
      addError('pathways', 'pathway has empty id');
    } else if (pathwayIdSet.has(pathway.id)) {
      addError(scope, `duplicate pathway id "${pathway.id}"`);
    }
    pathwayIdSet.add(pathway.id);

    if (!isNonEmptyString(pathway.title) || !isNonEmptyString(pathway.description)) {
      addError(scope, 'pathway title or description is empty');
    }
    if (!VALID_ENTRY_LEVELS.has(pathway.difficulty)) {
      addError(scope, `invalid difficulty "${String(pathway.difficulty)}"`);
    }
    if (!Array.isArray(pathway.steps) || pathway.steps.length === 0) {
      addError(scope, 'pathway must have at least one step');
      continue;
    }

    pathway.steps.forEach((step, idx) => {
      totalPathwaySteps += 1;
      const stepScope = `${scope}/step[${idx + 1}]`;
      if (!isNonEmptyString(step.clusterId) || !isNonEmptyString(step.workId)) {
        addError(stepScope, 'step clusterId or workId is empty');
        return;
      }
      if (!isNonEmptyString(step.bridgeNote)) {
        addError(stepScope, 'step bridgeNote is empty');
      }

      if (clustersById.has(step.clusterId)) {
        const worksInCluster = clusterWorkIds.get(step.clusterId)!;
        if (!worksInCluster.has(step.workId)) {
          const actualCluster = workToClusterId.get(step.workId);
          if (actualCluster) {
            addError(
              stepScope,
              `workId "${step.workId}" does not belong to loaded cluster "${step.clusterId}" (found in "${actualCluster}" instead)`,
            );
          } else {
            addError(
              stepScope,
              `workId "${step.workId}" not found inside loaded cluster "${step.clusterId}"`,
            );
          }
        } else {
          verifiedPathwaySteps += 1;
        }
      } else {
        const actualCluster = workToClusterId.get(step.workId);
        if (actualCluster) {
          addError(
            stepScope,
            `cluster "${step.clusterId}" is not loaded, yet workId "${step.workId}" exists in loaded cluster "${actualCluster}"`,
          );
        } else {
          pendingPathwaySteps += 1;
          addWarning(
            stepScope,
            `pending Wave 2 cluster "${step.clusterId}" (work "${step.workId}")`,
          );
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 5. Influence Links Integrity
  // -------------------------------------------------------------------------
  const influenceIdSet = new Set<string>();
  let activeInfluenceLinks = 0;
  let pendingInfluenceLinks = 0;
  const pendingInfluenceClusters = new Set<string>();

  for (const link of INFLUENCE_LINKS) {
    const scope = `influence:${link.id}`;
    if (!isNonEmptyString(link.id)) {
      addError('influences', 'influence link has empty id');
    } else if (influenceIdSet.has(link.id)) {
      addError(scope, `duplicate influence link id "${link.id}"`);
    }
    influenceIdSet.add(link.id);

    if (!isNonEmptyString(link.label) || !isNonEmptyString(link.narrative)) {
      addError(scope, 'influence link label or narrative is empty');
    }
    if (!VALID_INFLUENCE_KINDS.has(link.kind)) {
      addError(scope, `invalid influence kind "${String(link.kind)}"`);
    }
    if (
      link.fromClusterId === link.toClusterId &&
      link.fromLocationId === link.toLocationId
    ) {
      addError(scope, `self-referencing influence link on cluster "${link.fromClusterId}"`);
    }

    const fromLoaded = clustersById.has(link.fromClusterId);
    const toLoaded = clustersById.has(link.toClusterId);

    if (fromLoaded) {
      if (link.fromLocationId !== undefined) {
        const fromLocs = clusterLocationIds.get(link.fromClusterId)!;
        if (!fromLocs.has(link.fromLocationId)) {
          addError(
            scope,
            `fromLocationId "${link.fromLocationId}" not found in loaded cluster "${link.fromClusterId}" (${[...fromLocs].join(', ')})`,
          );
        }
      }
    } else {
      pendingInfluenceClusters.add(link.fromClusterId);
    }

    if (toLoaded) {
      if (link.toLocationId !== undefined) {
        const toLocs = clusterLocationIds.get(link.toClusterId)!;
        if (!toLocs.has(link.toLocationId)) {
          addError(
            scope,
            `toLocationId "${link.toLocationId}" not found in loaded cluster "${link.toClusterId}" (${[...toLocs].join(', ')})`,
          );
        }
      }
    } else {
      pendingInfluenceClusters.add(link.toClusterId);
    }

    if (fromLoaded && toLoaded) {
      activeInfluenceLinks += 1;
    } else {
      pendingInfluenceLinks += 1;
    }
  }

  if (pendingInfluenceClusters.size > 0) {
    addWarning(
      'influences',
      `${pendingInfluenceLinks} link(s) reference ${pendingInfluenceClusters.size} pending Wave 2 cluster(s): ${[...pendingInfluenceClusters].sort().join(', ')}`,
    );
  }

  // -------------------------------------------------------------------------
  // 6. Media Manifest Integrity Check
  // -------------------------------------------------------------------------
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const manifestPath = path.resolve(__dirname, '../src/data/media-manifest.json');
  let manifestEntryCount = 0;
  let resolvedActiveMediaCount = 0;

  if (fs.existsSync(manifestPath)) {
    try {
      const raw = fs.readFileSync(manifestPath, 'utf8');
      const manifest = JSON.parse(raw) as MediaManifest;
      if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
        addError('media-manifest', 'media-manifest.json must be a JSON object');
      } else {
        const entries = Object.entries(manifest);
        manifestEntryCount = entries.length;
        for (const [key, entry] of entries) {
          const mScope = `media-manifest:${key}`;
          if (!entry || typeof entry !== 'object') {
            addError(mScope, 'manifest entry must be an object');
            continue;
          }
          if (!isNonEmptyString(entry.url)) {
            addError(mScope, `invalid url "${String(entry.url)}"`);
          } else if (/^\/media\/[a-z0-9_-]+\.(?:jpe?g|png|webp|gif)$/i.test(entry.url)) {
            const localFilePath = path.resolve(__dirname, '../public', entry.url.replace(/^\/+/, ''));
            if (!fs.statSync(localFilePath, { throwIfNoEntry: false })?.isFile()) {
              addError(mScope, `local media file missing or empty: ${localFilePath}`);
            } else {
              const extension = path.extname(localFilePath).slice(1).toLowerCase().replace('jpeg', 'jpg');
              if (rasterExtension(fs.readFileSync(localFilePath)) !== extension) {
                addError(mScope, `local media does not match its file format: ${entry.url}`);
              }
            }
          } else if (!/^https:\/\/(?:upload|thumb)\.wikimedia\.org\//.test(entry.url)) {
            addError(mScope, `invalid media URL: ${entry.url}`);
          }
          if (!isNonEmptyString(entry.caption)) {
            addError(mScope, 'caption is empty');
          }
          if (!isNonEmptyString(entry.credit)) {
            addError(mScope, 'credit is empty');
          }
          if (!isNonEmptyString(entry.license) || !normalizeAndValidateLicense(entry.license)) {
            addError(mScope, 'license must be public domain or a free license');
          }
          if (!isNonEmptyString(entry.sourcePage) || !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/i.test(entry.sourcePage)) {
            addError(mScope, `invalid sourcePage "${String(entry.sourcePage)}"`);
          }
        }

        for (const key of activeMediaKeys) {
          if (manifest[key]?.url) {
            resolvedActiveMediaCount += 1;
          }
        }
      }
    } catch (err) {
      addError(
        'media-manifest',
        `failed to parse media-manifest.json: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  } else {
    addWarning('media-manifest', 'src/data/media-manifest.json not found');
  }

  // -------------------------------------------------------------------------
  // 7. Report & Summary Table
  // -------------------------------------------------------------------------
  const populatedEras = ERAS.filter((era) => (eraStats.get(era.id)?.clusters ?? 0) > 0);
  const pendingEras = ERAS.filter((era) => (eraStats.get(era.id)?.clusters ?? 0) === 0);

  const line = '='.repeat(76);
  const subline = '-'.repeat(76);

  console.log(line);
  console.log('  声律舆图 · 世界音乐史鉴赏图鉴 — Dataset Integrity Validation Report');
  console.log(line);
  console.log('');
  console.log('  SUMMARY METRICS');
  console.log(`  ${subline}`);
  console.log(
    `  ${'Populated Eras'.padEnd(36)} ${String(populatedEras.length).padStart(4)} / ${ERAS.length}  (${populatedEras.map((e) => e.id).join(', ')})`,
  );
  if (pendingEras.length > 0) {
    console.log(
      `  ${'Pending Wave 2 Eras'.padEnd(36)} ${String(pendingEras.length).padStart(4)} / ${ERAS.length}  (${pendingEras.map((e) => e.id).join(', ')})`,
    );
  }
  console.log(`  ${'Total Clusters'.padEnd(36)} ${String(ALL_CLUSTERS.length).padStart(4)}`);
  console.log(`  ${'Total Map Locations (Beacons)'.padEnd(36)} ${String(totalLocations).padStart(4)}`);
  console.log(
    `  ${'Multi-Location Clusters'.padEnd(36)} ${String(multiLocationClusters.length).padStart(4)}  (${multiLocationClusters.map((c) => `${c.id}:${c.count}`).join(', ') || 'none'})`,
  );
  console.log(`  ${'Total Composers'.padEnd(36)} ${String(totalComposers).padStart(4)}`);
  console.log(`  ${'Total Works'.padEnd(36)} ${String(totalWorks).padStart(4)}`);
  console.log(
    `  ${'Glossary Terms'.padEnd(36)} ${String(Object.keys(GLOSSARY).length).padStart(4)} / ${GLOSSARY_IDS.length}`,
  );
  console.log(
    `  ${'Influence Links (Active / Total)'.padEnd(36)} ${String(activeInfluenceLinks).padStart(4)} / ${INFLUENCE_LINKS.length}  (pending Wave 2: ${pendingInfluenceLinks})`,
  );
  console.log(
    `  ${'Curated Pathways / Steps'.padEnd(36)} ${String(CURATED_PATHWAYS.length).padStart(4)} pathways, ${verifiedPathwaySteps}/${totalPathwaySteps} steps verified (pending: ${pendingPathwaySteps})`,
  );
  console.log(
    `  ${'Media Manifest Coverage'.padEnd(36)} ${String(resolvedActiveMediaCount).padStart(4)} / ${activeMediaKeys.size} active keys (${manifestEntryCount} total manifest entries)`,
  );

  console.log('');
  console.log('  POPULATED ERAS BREAKDOWN');
  console.log(`  ${subline}`);
  console.log(
    `  ${'Era'.padEnd(10)} ${'Title'.padEnd(28)} ${'Clusters'.padStart(8)} ${'Beacons'.padStart(8)} ${'Composers'.padStart(10)} ${'Works'.padStart(7)}`,
  );
  for (const era of ERAS) {
    const s = eraStats.get(era.id)!;
    const status = s.clusters > 0 ? '' : ' (Wave 2)';
    console.log(
      `  ${era.id.padEnd(10)} ${padDisplayEnd(era.shortTitle + status, 28)} ${String(s.clusters).padStart(8)} ${String(s.locations).padStart(8)} ${String(s.composers).padStart(10)} ${String(s.works).padStart(7)}`,
    );
  }

  console.log('');
  console.log('  WORK BREAKDOWN BY LISTENING GUIDE MODE (6 ARCHETYPES)');
  console.log(`  ${subline}`);
  for (const mode of ALL_LISTENING_MODES) {
    const count = modeCounts[mode];
    const pct = totalWorks > 0 ? ((count / totalWorks) * 100).toFixed(1) : '0.0';
    const bar = '#'.repeat(Math.round((count / Math.max(totalWorks, 1)) * 28));
    console.log(
      `  ${mode.padEnd(24)} ${String(count).padStart(4)}  (${pct.padStart(5)}%)  ${bar}`,
    );
  }

  console.log('');
  if (warnings.length > 0) {
    console.log(`  WARNINGS (${warnings.length})`);
    console.log(`  ${subline}`);
    for (const w of warnings) {
      console.log(`  ! ${w}`);
    }
    console.log('');
  }

  if (errors.length > 0) {
    console.error(`  HARD INTEGRITY ERRORS (${errors.length})`);
    console.error(`  ${subline}`);
    for (const e of errors) {
      console.error(`  x ${e}`);
    }
    console.error('');
    console.error(line);
    console.error(`  VALIDATION FAILED with ${errors.length} error(s) and ${warnings.length} warning(s).`);
    console.error(line);
    process.exit(1);
  }

  console.log(line);
  console.log(`  VALIDATION PASSED with 0 errors and ${warnings.length} warning(s).`);
  console.log(line);
}

main();
