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

import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { appTranslationRef } from './app';

const zh = createTranslationMessages({
  ref: appTranslationRef,
  full: false,
  messages: {
    'sidebar.search': '搜索',
    'sidebar.menu': '菜单',
    'sidebar.home': '首页',
    'sidebar.catalog': '软件编目',
    'sidebar.catalog.domains': '域',
    'sidebar.catalog.systems': '系统',
    'sidebar.catalog.components': '组件',
    'sidebar.catalog.apis': 'APIs',
    'sidebar.catalog.resources': '资源',
    'sidebar.catalog.groups': '组',
    'sidebar.catalog.users': '用户',
    'sidebar.mySquad': '我的小组',
    'sidebar.mySquads': '我的小组',
    'sidebar.apis': 'APIs',
    'sidebar.docs': '文档',
    'sidebar.create': '创建...',
    'sidebar.unprocessedEntities': '待处理实体',
    'sidebar.settings': '设置',
    'sidebar.devtools': '开发者工具',
    'home.searchPlaceholder': '搜索',
    'home.topVisited': '热门访问',
    'home.recentlyVisited': '最近访问',
    'settings.advanced': '高级',
    'settings.notifications': '通知',
  },
});

export default zh;
