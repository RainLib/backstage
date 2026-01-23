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
import { catalogImportTranslationRef } from '@backstage/plugin-catalog-import/alpha';

const zh = createTranslationMessages({
  ref: catalogImportTranslationRef,
  full: false,
  messages: {
    'buttons.back': '返回',
    'defaultImportPage.headerTitle': '注册现有组件',
    'defaultImportPage.contentHeaderTitle':
      '开始在 {{appTitle}} 中跟踪您的组件',
    'defaultImportPage.supportTitle':
      '通过将组件添加到软件编目中，开始在 {{appTitle}} 中跟踪您的组件。',
    'importInfoCard.title': '注册现有组件',
    'importInfoCard.deepLinkTitle': '进一步了解软件编目',
    'importInfoCard.linkDescription':
      '输入源代码仓库的 URL 以将其添加到 {{appTitle}}。',
    'importInfoCard.fileLinkTitle': '链接到现有实体文件',
    'importInfoCard.examplePrefix': '示例：',
    'importInfoCard.fileLinkDescription':
      '向导会分析文件，预览实体，并将它们添加到 {{appTitle}} 编目中。',
    'importInfoCard.githubIntegration.title': '链接到仓库',
    'importInfoCard.githubIntegration.label': '仅限 GitHub',
    'importInfoCard.exampleDescription':
      '向导会发现仓库中的所有 {{catalogFilename}} 文件，预览实体，并将它们添加到 {{appTitle}} 编目中。',
    'importInfoCard.preparePullRequestDescription':
      '如果未找到实体，向导正准备一个拉取请求 (Pull Request)，该请求会添加一个示例 {{catalogFilename}}，并准备好 {{appTitle}} 编目，一旦拉取请求合并，就会加载所有实体。',
    'importStepper.singleLocation.title': '选择位置',
    'importStepper.singleLocation.description': '已发现位置：1',
    'importStepper.multipleLocations.title': '选择位置',
    'importStepper.multipleLocations.description':
      '已发现位置：{{length, number}}',
    'importStepper.noLocation.title': '创建拉取请求',
    'importStepper.noLocation.createPr.detailsTitle': '拉取请求详情',
    'importStepper.noLocation.createPr.titleLabel': '拉取请求标题',
    'importStepper.noLocation.createPr.titlePlaceholder':
      '添加 Backstage 编目实体描述符文件',
    'importStepper.noLocation.createPr.bodyLabel': '拉取请求内容',
    'importStepper.noLocation.createPr.bodyPlaceholder':
      '支持 Markdown 的描述文本',
    'importStepper.noLocation.createPr.configurationTitle': '实体配置',
    'importStepper.noLocation.createPr.componentNameLabel': '创建的组件名称',
    'importStepper.noLocation.createPr.componentNamePlaceholder':
      'my-component',
    'importStepper.noLocation.createPr.ownerLoadingText': '正在加载组...',
    'importStepper.noLocation.createPr.ownerHelperText':
      '从列表中选择负责人或输入组或用户的引用',
    'importStepper.noLocation.createPr.ownerErrorHelperText': '必填项',
    'importStepper.noLocation.createPr.ownerLabel': '实体负责人',
    'importStepper.noLocation.createPr.ownerPlaceholder': 'my-group',
    'importStepper.noLocation.createPr.codeownersHelperText':
      '警告：如果在目标位置未找到 CODEOWNERS 文件，此操作可能会失败。',
    'importStepper.analyze.title': '选择 URL',
    'importStepper.prepare.title': '导入动作',
    'importStepper.prepare.description': '可选',
    'importStepper.review.title': '审核',
    'importStepper.finish.title': '完成',
    'stepFinishImportLocation.backButtonText': '注册另一个',
    'stepFinishImportLocation.repository.title': '以下拉取请求已打开：',
    'stepFinishImportLocation.repository.description':
      '您的实体将在拉取请求合并后立即导入。',
    'stepFinishImportLocation.locations.new': '以下实体已添加到编目中：',
    'stepFinishImportLocation.locations.existing': '已触发以下位置的刷新：',
    'stepFinishImportLocation.locations.viewButtonText': '查看组件',
    'stepFinishImportLocation.locations.backButtonText': '注册另一个',
    'stepInitAnalyzeUrl.error.repository': '无法为您的仓库生成实体',
    'stepInitAnalyzeUrl.error.locations': '此位置没有实体',
    'stepInitAnalyzeUrl.error.default':
      '收到类型为 {{type}} 的未知分析结果。请联系支持团队。',
    'stepInitAnalyzeUrl.error.url': '必须以 http:// 或 https:// 开头。',
    'stepInitAnalyzeUrl.urlHelperText':
      '输入实体文件的完整路径以开始跟踪您的组件',
    'stepInitAnalyzeUrl.nextButtonText': '分析',
    'stepPrepareCreatePullRequest.description':
      '您输入了指向 {{integrationType}} 仓库的链接，但找不到 {{catalogFilename}}。使用此表单打开一个拉取请求来创建一个。',
    'stepPrepareCreatePullRequest.previewPr.title': '预览拉取请求',
    'stepPrepareCreatePullRequest.previewPr.subheader': '创建一个新的拉取请求',
    'stepPrepareCreatePullRequest.previewCatalogInfo.title': '预览实体',
    'stepPrepareCreatePullRequest.nextButtonText': '创建 PR',
    'stepPrepareSelectLocations.locations.description':
      '从您的 git 仓库中选择一个或多个位置：',
    'stepPrepareSelectLocations.locations.selectAll': '全选',
    'stepPrepareSelectLocations.existingLocations.description':
      '这些位置已经存在于编目中：',
    'stepPrepareSelectLocations.nextButtonText': '审核',
    'stepReviewLocation.prepareResult.title': '以下拉取请求已打开：',
    'stepReviewLocation.prepareResult.description':
      '您已经可以导入该位置，一旦拉取请求合并，{{appTitle}} 将立即获取实体。',
    'stepReviewLocation.catalog.exists': '以下位置已经存在于编目中：',
    'stepReviewLocation.catalog.new': '以下实体将被添加到编目中：',
    'stepReviewLocation.refresh': '刷新',
    'stepReviewLocation.import': '导入',
  },
});

export default zh;
