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
import { catalogGraphTranslationRef } from '@backstage/plugin-catalog-graph/alpha';

const zh = createTranslationMessages({
  ref: catalogGraphTranslationRef,
  full: false,
  messages: {
    'catalogGraphCard.title': '关系',
    'catalogGraphCard.deepLinkTitle': '查看图形',
    'catalogGraphPage.title': '编目图',
    'catalogGraphPage.filterToggleButtonTitle': '过滤器',
    'catalogGraphPage.supportButtonDescription':
      '通过将组件添加到软件编目中开始跟踪。',
    'catalogGraphPage.simplifiedSwitchLabel': '简化',
    'catalogGraphPage.mergeRelationsSwitchLabel': '合并关系',
    'catalogGraphPage.zoomOutDescription':
      '使用捏合和缩放来移动图表。点击更改活动节点，按住 Shift 点击导航到实体。',
    'catalogGraphPage.curveFilter.title': '曲线',
    'catalogGraphPage.curveFilter.curveMonotoneX': '单调 X',
    'catalogGraphPage.curveFilter.curveStepBefore': '阶梯 (前)',
    'catalogGraphPage.directionFilter.title': '方向',
    'catalogGraphPage.directionFilter.leftToRight': '左到右',
    'catalogGraphPage.directionFilter.rightToLeft': '右到左',
    'catalogGraphPage.directionFilter.topToBottom': '上到下',
    'catalogGraphPage.directionFilter.bottomToTop': '下到上',
    'catalogGraphPage.maxDepthFilter.title': '最大深度',
    'catalogGraphPage.maxDepthFilter.inputPlaceholder': '∞ 无穷大',
    'catalogGraphPage.maxDepthFilter.clearButtonAriaLabel': '清除最大深度',
    'catalogGraphPage.selectedKindsFilter.title': '种类 (Kinds)',
    'catalogGraphPage.selectedRelationsFilter.title': '关系',
  },
});

export default zh;
