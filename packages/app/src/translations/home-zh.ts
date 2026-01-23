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
import { homeTranslationRef } from '@backstage/plugin-home/alpha';

const zh = createTranslationMessages({
  ref: homeTranslationRef,
  full: false,
  messages: {
    'addWidgetDialog.title': '向仪表板添加新组件',
    'customHomepageButtons.edit': '编辑',
    'customHomepageButtons.restoreDefaults': '恢复默认值',
    'customHomepageButtons.clearAll': '清除全部',
    'customHomepageButtons.addWidget': '添加组件',
    'customHomepageButtons.save': '保存',
    'customHomepageButtons.cancel': '取消',
    'customHomepage.noWidgets': "尚未添加组件。通过点击 '添加组件' 按钮开始。",
    'widgetSettingsOverlay.editSettingsTooptip': '编辑设置',
    'widgetSettingsOverlay.deleteWidgetTooltip': '删除组件',
    'widgetSettingsOverlay.submitButtonTitle': '提交',
    'widgetSettingsOverlay.cancelButtonTitle': '取消',
    'starredEntityListItem.removeFavoriteEntityTitle': '从收藏中移除实体',
    'visitList.empty.title': '尚无访问记录。',
    'visitList.empty.description':
      '一旦您开始使用 Backstage，您的访问记录将出现在这里，作为继续先前操作的快速链接。',
    'visitList.few.title': '您访问的页面越多，这里显示的页面就越多。',
    'quickStart.title': '入门指南',
    'quickStart.description': '开始使用 Backstage',
    'quickStart.learnMoreLinkTitle': '了解更多',
    'starredEntities.noStarredEntitiesMessage':
      '点击实体名称旁边的星星将其添加到此列表中！',
    'visitedByType.action.viewMore': '查看更多',
    'visitedByType.action.viewLess': '查看较少',
    'featuredDocsCard.learnMoreTitle': '了解更多',
    'featuredDocsCard.empty.title': '无显示文档',
    'featuredDocsCard.empty.description':
      '创建您自己的文档。查看我们的入门提示。',
    'featuredDocsCard.empty.learnMoreLinkTitle': '文档',
  },
});

export default zh;
