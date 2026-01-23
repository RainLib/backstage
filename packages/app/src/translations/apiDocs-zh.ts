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
import { apiDocsTranslationRef } from '@backstage/plugin-api-docs/alpha';

const zh = createTranslationMessages({
  ref: apiDocsTranslationRef,
  full: false,
  messages: {
    'apiDefinitionCard.error.title': '无法获取 API',
    'apiDefinitionCard.rawButtonTitle': '原始数据',
    'apiDefinitionDialog.closeButtonTitle': '关闭',
    'apiDefinitionDialog.tabsAriaLabel': 'API 定义选项',
    'apiDefinitionDialog.toggleButtonAriaLabel': '切换 API 定义对话框',
    'apiDefinitionDialog.rawButtonTitle': '原始数据',
    'defaultApiExplorerPage.title': 'API',
    'defaultApiExplorerPage.subtitle': '{{orgName}} API 浏览器',
    'defaultApiExplorerPage.pageTitleOverride': 'API',
    'defaultApiExplorerPage.createButtonTitle': '注册现有 API',
    'defaultApiExplorerPage.supportButtonTitle': '您所有的 API',
    'consumedApisCard.title': '使用的 API',
    'consumedApisCard.error.title': '无法加载 API',
    'consumedApisCard.emptyContent.title': '此 {{entity}} 不使用任何 API。',
    'hasApisCard.title': 'API',
    'hasApisCard.error.title': '无法加载 API',
    'hasApisCard.emptyContent.title': '此 {{entity}} 不包含任何 API。',
    'providedApisCard.title': '提供的 API',
    'providedApisCard.error.title': '无法加载 API',
    'providedApisCard.emptyContent.title': '此 {{entity}} 不提供任何 API。',
    'apiEntityColumns.typeTitle': '类型',
    'apiEntityColumns.apiDefinitionTitle': 'API 定义',
    'consumingComponentsCard.title': '消费者',
    'consumingComponentsCard.error.title': '无法加载组件',
    'consumingComponentsCard.emptyContent.title': '没有组件使用此 API。',
    'providingComponentsCard.title': '提供者',
    'providingComponentsCard.error.title': '无法加载组件',
    'providingComponentsCard.emptyContent.title': '没有组件提供此 API。',
    apisCardHelpLinkTitle: '了解如何更改此设置',
  },
});

export default zh;
