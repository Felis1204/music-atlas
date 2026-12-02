import type { Cluster } from '../../types/music';
import { ERA_01_CLUSTERS } from './era-01';
import { ERA_02_CLUSTERS } from './era-02';
import { ERA_03_CLUSTERS } from './era-03';
import { ERA_04_CLUSTERS } from './era-04';
import { ERA_05_CLUSTERS } from './era-05';
import { ERA_06_CLUSTERS } from './era-06';
import { ERA_07_CLUSTERS } from './era-07';
import { ERA_08_CLUSTERS } from './era-08';
import { ERA_09_CLUSTERS } from './era-09';
import { ERA_10_CLUSTERS } from './era-10';

export const ALL_CLUSTERS: Cluster[] = [
  ...ERA_01_CLUSTERS,
  ...ERA_02_CLUSTERS,
  ...ERA_03_CLUSTERS,
  ...ERA_04_CLUSTERS,
  ...ERA_05_CLUSTERS,
  ...ERA_06_CLUSTERS,
  ...ERA_07_CLUSTERS,
  ...ERA_08_CLUSTERS,
  ...ERA_09_CLUSTERS,
  ...ERA_10_CLUSTERS,
];
