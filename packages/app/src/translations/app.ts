/*
 * Copyright 2026 The Backstage Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { createTranslationRef } from '@backstage/core-plugin-api/alpha';
import { createTranslationResource } from '@backstage/core-plugin-api/alpha';

/** @alpha */
export const appTranslationRef = createTranslationRef({
  id: 'app',
  messages: {
    sidebar: {
      search: 'Search',
      menu: 'Menu',
      home: 'Home',
      catalog: 'Catalog',
      'catalog.domains': 'Domains',
      'catalog.systems': 'Systems',
      'catalog.components': 'Components',
      'catalog.apis': 'APIs',
      'catalog.resources': 'Resources',
      'catalog.groups': 'Groups',
      'catalog.users': 'Users',
      mySquad: 'My Squad',
      mySquads: 'My Squads',
      apis: 'APIs',
      docs: 'Docs',
      create: 'Create...',
      unprocessedEntities: 'Unprocessed Entities',
      settings: 'Settings',
      devtools: 'DevTools',
    },
    home: {
      searchPlaceholder: 'Search',
      topVisited: 'Top Visited',
      recentlyVisited: 'Recently Visited',
    },
    settings: {
      advanced: 'Advanced',
      notifications: 'Notifications',
    },
  },
});

export const appTranslations = createTranslationResource({
  ref: appTranslationRef,
  translations: {
    zh: () => import('./app-zh'),
  },
});
