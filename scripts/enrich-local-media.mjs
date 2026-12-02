#!/usr/bin/env node
/** Discover Wikimedia file candidates for human review. This script never changes the manifest. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  MEDIA_CATALOG,
  buildVerifiedEntryFromPage,
  indexPagesByRequestedTitle,
  isValidManifestEntry,
  scanClusterMediaKeys,
} from './fetch-wikimedia-assets.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(PROJECT_ROOT, 'src/data/media-manifest.json');

const ENWIKI_API = 'https://en.wikipedia.org/w/api.php';
const USER_AGENT = 'AtlasOfSound/1.0 (Educational Music History Atlas)';
const THUMB_WIDTH = 720;

// Exact English Wikipedia article titles for unresolved clusters & composers
const WIKI_ARTICLE_MAP = {
  'cluster-c01': 'Bianzhong of Marquis Yi of Zeng',
  'composer-zenghouyi-bells': 'Bianzhong',
  'composer-cai-wenji': 'Cai Wenji',
  'composer-ji-kang': 'Ji Kang',
  'composer-seikilos': 'Seikilos epitaph',
  'composer-delphic-hymns': 'Delphic Hymns',
  'composer-euripides': 'Euripides',
  'cluster-c03': 'Natya Shastra',
  'composer-vedic-chanters': 'Samaveda',
  'composer-bharata-muni': 'Bharata Muni',
  'composer-rudra-veena': 'Rudra veena',
  'cluster-c04': 'Lyres of Ur',
  'composer-hurrian-hymn': 'Hurrian songs',
  'composer-ur-lyre': 'Lyres of Ur',
  'composer-wang-wei': 'Wang Wei (Tang dynasty)',
  'composer-jiang-kui': 'Jiang Kui',
  'composer-guo-mian': 'Guqin',
  'composer-huan-yi': 'Plum blossom',
  'cluster-c08': 'Gagaku',
  'composer-heian-kangen': 'Shō (instrument)',
  'composer-heian-biwa': 'Biwa',
  'cluster-c09': 'Oud',
  'composer-safi-al-din': 'Safi al-Din al-Urmawi',
  'composer-ziryab': 'Mosque–Cathedral of Córdoba',
  'composer-byrd': 'William Byrd',
  'cluster-c12': 'Kunqu',
  'composer-purandara-dasa': 'Purandara Dasa',
  'composer-amannisa-khan': 'Twelve Muqam',
  'cluster-c15': 'Antonio Stradivari',
  'composer-domenico-scarlatti': 'Domenico Scarlatti',
  'composer-pergolesi': 'Giovanni Battista Pergolesi',
  'cluster-c16': 'St. Thomas Church, Leipzig',
  'composer-handel': 'George Frideric Handel',
  'composer-pachelbel': 'Johann Pachelbel',
  'cluster-c17': 'Palace of Versailles',
  'composer-couperin': 'François Couperin',
  'composer-rameau': 'Jean-Philippe Rameau',
  'cluster-c18': 'Westminster Abbey',
  'composer-purcell': 'Henry Purcell',
  'cluster-c19': 'Koto (instrument)',
  'composer-yatsuhashi-kengyo': 'Koto (instrument)',
  'composer-shakuhachi-komuso': 'Shakuhachi',
  'cluster-c20': 'Musikverein',
  'composer-beethoven': 'Ludwig van Beethoven',
  'cluster-c21': 'Pipa',
  'composer-peking-opera': 'Peking opera',
  'cluster-c23': 'Bayreuth Festspielhaus',
  'cluster-c24': 'Palais Garnier',
  'composer-bizet': 'Georges Bizet',
  'cluster-c25': 'La Scala',
  'cluster-c26': 'Gamelan',
  'composer-java-gamelan': 'Javanese gamelan',
  'cluster-c28': 'Rudolfinum',
  'cluster-c29': 'Troldhaugen',
  'composer-rodrigo': 'Joaquín Rodrigo',
  'cluster-c32': 'Vienna State Opera',
  'cluster-c33': 'Théâtre des Champs-Élysées',
  'composer-stravinsky': 'Igor Stravinsky',
  'composer-prokofiev': 'Sergei Prokofiev',
  'composer-shostakovich': 'Dmitri Shostakovich',
  'cluster-c34': 'Vienna Secession',
  'composer-schoenberg': 'Arnold Schoenberg',
  'composer-berg': 'Alban Berg',
  'cluster-c35': 'Carnegie Hall',
  'composer-gershwin': 'George Gershwin',
  'composer-charlie-parker': 'Charlie Parker',
  'composer-carlos-gardel': 'Carlos Gardel',
  'cluster-c38': 'Prepared piano',
  'composer-messiaen': 'Olivier Messiaen',
  'composer-john-cage': 'John Cage',
  'composer-ligeti': 'György Ligeti',
  'composer-takemitsu': 'Toru Takemitsu',
  'cluster-c39': 'Village Vanguard',
  'composer-john-coltrane': 'John Coltrane',
  'composer-dave-brubeck': 'Dave Brubeck',
  'cluster-c40': 'Tallinn',
  'composer-philip-glass': 'Philip Glass',
  'composer-arvo-part': 'Arvo Pärt',
  'cluster-c41': 'National Centre for the Performing Arts (China)',
  'composer-tan-dun': 'Tan Dun',
  'cluster-c42': 'Royal Albert Hall',
  'composer-morricone': 'Ennio Morricone',
  'composer-max-richter': 'Max Richter',
  'cluster-c43': 'Suntory Hall',
  'composer-ryuichi-sakamoto': 'Ryuichi Sakamoto',
  'cluster-c44': 'Harpa (concert hall)',
  'composer-einaudi': 'Ludovico Einaudi',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithTimeout(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      headers: { 'User-Agent': USER_AGENT },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(t);
  }
}

async function fetchJson(paramsObj) {
  const params = new URLSearchParams({ format: 'json', ...paramsObj });
  const res = await fetchWithTimeout(`${ENWIKI_API}?${params.toString()}`, 14000);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const existing = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const allKeys = scanClusterMediaKeys();
  const missingKeys = allKeys.filter((k) => !isValidManifestEntry(existing[k]) && MEDIA_CATALOG[k]);

  console.log(`Existing valid entries: ${Object.keys(existing).length}`);
  console.log(`Missing catalog keys to enrich: ${missingKeys.length}`);

  const resolvedMap = new Map(); // mediaKey -> verified entry with _origUrl/_thumbUrl

  // Step 1: Re-query curated File: titles for missing keys (handles previously wsrv-rate-limited items)
  const curatedTitles = [];
  const seen = new Set();
  for (const key of missingKeys) {
    for (const f of MEDIA_CATALOG[key].files ?? []) {
      if (!seen.has(f)) {
        seen.add(f);
        curatedTitles.push(f);
      }
    }
  }
  const pageByTitle = new Map();
  for (let i = 0; i < curatedTitles.length; i += 20) {
    const batch = curatedTitles.slice(i, i + 20);
    try {
      const data = await fetchJson({
        action: 'query',
        redirects: '1',
        prop: 'imageinfo',
        iiprop: 'url|extmetadata|mime|size',
        iiurlwidth: String(THUMB_WIDTH),
        titles: batch.join('|'),
      });
      for (const [t, p] of indexPagesByRequestedTitle(batch, data).entries()) {
        pageByTitle.set(t, p);
      }
    } catch (e) {
      console.error(`Curated batch error: ${e.message}`);
    }
    await sleep(150);
  }

  for (const key of missingKeys) {
    const spec = MEDIA_CATALOG[key];
    for (const f of spec.files ?? []) {
      const entry = buildVerifiedEntryFromPage(pageByTitle.get(f), spec);
      if (entry) {
        resolvedMap.set(key, entry);
        break;
      }
    }
  }
  console.log(`Resolved via curated File: titles: ${resolvedMap.size}`);

  // Step 2: Query en.wikipedia.org prop=pageimages for still-missing keys
  const stillMissing = missingKeys.filter((k) => !resolvedMap.has(k) && WIKI_ARTICLE_MAP[k]);
  const articleTitles = Array.from(new Set(stillMissing.map((k) => WIKI_ARTICLE_MAP[k])));
  const articleToFile = new Map();

  for (let i = 0; i < articleTitles.length; i += 25) {
    const batch = articleTitles.slice(i, i + 25);
    try {
      const data = await fetchJson({
        action: 'query',
        redirects: '1',
        prop: 'pageimages',
        piprop: 'name',
        titles: batch.join('|'),
      });
      const indexed = indexPagesByRequestedTitle(batch, data);
      for (const [reqTitle, page] of indexed.entries()) {
        if (page?.pageimage && !/\.svg$/i.test(page.pageimage)) {
          articleToFile.set(reqTitle, `File:${page.pageimage}`);
        }
      }
    } catch (e) {
      console.error(`Pageimages batch error: ${e.message}`);
    }
    await sleep(150);
  }

  const discoveredFiles = Array.from(new Set(articleToFile.values()));
  const discoveredPages = new Map();
  for (let i = 0; i < discoveredFiles.length; i += 20) {
    const batch = discoveredFiles.slice(i, i + 20);
    try {
      const data = await fetchJson({
        action: 'query',
        redirects: '1',
        prop: 'imageinfo',
        iiprop: 'url|extmetadata|mime|size',
        iiurlwidth: String(THUMB_WIDTH),
        titles: batch.join('|'),
      });
      for (const [t, p] of indexPagesByRequestedTitle(batch, data).entries()) {
        discoveredPages.set(t, p);
      }
    } catch (e) {
      console.error(`Discovered imageinfo error: ${e.message}`);
    }
    await sleep(150);
  }

  let wikiResolved = 0;
  for (const key of stillMissing) {
    const fileTitle = articleToFile.get(WIKI_ARTICLE_MAP[key]);
    if (!fileTitle) continue;
    const entry = buildVerifiedEntryFromPage(discoveredPages.get(fileTitle), MEDIA_CATALOG[key]);
    if (entry) {
      resolvedMap.set(key, entry);
      wikiResolved += 1;
    }
  }
  console.log(`Resolved via Wikipedia pageimages (verified PD/CC): ${wikiResolved}`);
  console.log('Review these file pages and add accepted titles to MEDIA_CATALOG:');
  for (const [key, entry] of resolvedMap.entries()) {
    console.log(`${key} · ${entry.license} · ${entry.sourcePage}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
