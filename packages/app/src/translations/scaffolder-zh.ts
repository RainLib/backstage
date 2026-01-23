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
import { scaffolderTranslationRef } from '@backstage/plugin-scaffolder/alpha';

const zh = createTranslationMessages({
  ref: scaffolderTranslationRef,
  full: false,
  messages: {
    'aboutCard.launchTemplate': '启动模板',
    'actionsPage.title': '已安装的动作',
    'actionsPage.pageTitle': '创建新组件',
    'actionsPage.subtitle': '这里是所有已安装动作的集合',
    'actionsPage.content.emptyState.title': '无显示信息',
    'actionsPage.content.emptyState.description':
      '没有安装动作或与后端通信出现问题。',
    'actionsPage.content.searchFieldPlaceholder': '搜索动作',
    'actionsPage.action.input': '输入',
    'actionsPage.action.output': '输出',
    'actionsPage.action.examples': '示例',
    'fields.entityNamePicker.title': '名称',
    'fields.entityNamePicker.description': '实体的唯一名称',
    'fields.entityPicker.title': '实体',
    'fields.entityPicker.description': '编目中的一个实体',
    'fields.entityTagsPicker.title': '标签',
    'fields.entityTagsPicker.description':
      '添加任何相关标签，按 "Enter" 添加新标签。格式：[a-z0-9+#] 以 [-] 分隔，最多 63 个字符',
    'fields.multiEntityPicker.title': '实体',
    'fields.multiEntityPicker.description': '编目中的实体',
    'fields.myGroupsPicker.title': '实体',
    'fields.myGroupsPicker.description': '编目中的实体',
    'fields.ownedEntityPicker.title': '实体',
    'fields.ownedEntityPicker.description': '编目中的实体',
    'fields.ownerPicker.title': '负责人',
    'fields.ownerPicker.description': '实体的负责人',
    'fields.azureRepoPicker.organization.title': '组织',
    'fields.azureRepoPicker.organization.description': '此仓库所属的组织',
    'fields.azureRepoPicker.project.title': '项目',
    'fields.azureRepoPicker.project.description': '此仓库所属的项目',
    'fields.bitbucketRepoPicker.workspaces.title': '允许的工作空间',
    'fields.bitbucketRepoPicker.workspaces.inputTitle': '工作空间',
    'fields.bitbucketRepoPicker.workspaces.description': '此仓库所属的工作空间',
    'fields.bitbucketRepoPicker.project.title': '允许的项目',
    'fields.bitbucketRepoPicker.project.inputTitle': '项目',
    'fields.bitbucketRepoPicker.project.description': '此仓库所属的项目',
    'fields.gerritRepoPicker.owner.title': '负责人',
    'fields.gerritRepoPicker.owner.description': '项目的负责人（可选）',
    'fields.gerritRepoPicker.parent.title': '父级',
    'fields.gerritRepoPicker.parent.description': '仓库所属的父项目',
    'fields.giteaRepoPicker.owner.title': '可用负责人',
    'fields.giteaRepoPicker.owner.inputTitle': '负责人',
    'fields.giteaRepoPicker.owner.description':
      '此仓库所属的 Gitea 命名空间。可以是组织、组、子组、用户或项目的名称。',
    'fields.githubRepoPicker.owner.title': '可用负责人',
    'fields.githubRepoPicker.owner.inputTitle': '负责人',
    'fields.githubRepoPicker.owner.description': '此仓库所属的组织、用户或项目',
    'fields.gitlabRepoPicker.owner.title': '可用负责人',
    'fields.gitlabRepoPicker.owner.inputTitle': '负责人',
    'fields.gitlabRepoPicker.owner.description':
      '此仓库所属的 GitLab 命名空间。可以是组织、组、子组、用户或项目的名称。',
    'fields.repoUrlPicker.host.title': '主机',
    'fields.repoUrlPicker.host.description': '将创建仓库的主机',
    'fields.repoUrlPicker.repository.title': '可用仓库',
    'fields.repoUrlPicker.repository.inputTitle': '仓库',
    'fields.repoUrlPicker.repository.description': '仓库名称',
    'fields.repoOwnerPicker.title': '负责人',
    'fields.repoOwnerPicker.description': '仓库的负责人',
    'listTaskPage.title': '模板任务列表',
    'listTaskPage.pageTitle': '模版任务',
    'listTaskPage.subtitle': '所有已开始的任务',
    'listTaskPage.content.emptyState.title': '无显示信息',
    'listTaskPage.content.emptyState.description':
      '没有任务或与后端通信出现问题。',
    'listTaskPage.content.tableTitle': '任务',
    'listTaskPage.content.tableCell.taskID': '任务 ID',
    'listTaskPage.content.tableCell.template': '模板',
    'listTaskPage.content.tableCell.created': '创建时间',
    'listTaskPage.content.tableCell.owner': '负责人',
    'listTaskPage.content.tableCell.status': '状态',
    'ownerListPicker.title': '任务负责人',
    'ownerListPicker.options.owned': '我的',
    'ownerListPicker.options.all': '全部',
    'ongoingTask.title': '运行中',
    'ongoingTask.pageTitle.hasTemplateName': '{{templateName}} 的运行',
    'ongoingTask.pageTitle.noTemplateName': 'Scaffolder 运行',
    'ongoingTask.subtitle': '任务 {{taskId}}',
    'ongoingTask.cancelButtonTitle': '取消',
    'ongoingTask.retryButtonTitle': '重试',
    'ongoingTask.startOverButtonTitle': '重新开始',
    'ongoingTask.hideLogsButtonTitle': '隐藏日志',
    'ongoingTask.showLogsButtonTitle': '显示日志',
    'ongoingTask.contextMenu.hideLogs': '隐藏日志',
    'ongoingTask.contextMenu.showLogs': '显示日志',
    'ongoingTask.contextMenu.hideButtonBar': '隐藏按钮栏',
    'ongoingTask.contextMenu.retry': '重试',
    'ongoingTask.contextMenu.showButtonBar': '显示按钮栏',
    'ongoingTask.contextMenu.startOver': '重新开始',
    'ongoingTask.contextMenu.cancel': '取消',
    'templateEditorForm.stepper.emptyText': '模板中没有可预览的规格参数。',
    'renderSchema.tableCell.name': '名称',
    'renderSchema.tableCell.title': '标题',
    'renderSchema.tableCell.description': '描述',
    'renderSchema.tableCell.type': '类型',
    'renderSchema.undefined': '未定义架构',
    'templatingExtensions.title': '模板扩展',
    'templatingExtensions.pageTitle': '模板扩展',
    'templatingExtensions.subtitle': '可用模板扩展的集合',
    'templatingExtensions.content.emptyState.title': '无显示信息',
    'templatingExtensions.content.emptyState.description':
      '没有可用模板扩展或与后端通信出现问题。',
    'templatingExtensions.content.searchFieldPlaceholder': '搜索扩展',
    'templatingExtensions.content.filters.title': '过滤器',
    'templatingExtensions.content.filters.notAvailable': '未定义模板过滤器。',
    'templatingExtensions.content.filters.metadataAbsent': '过滤器元数据不可用',
    'templatingExtensions.content.filters.schema.input': '输入',
    'templatingExtensions.content.filters.schema.arguments': '参数',
    'templatingExtensions.content.filters.schema.output': '输出',
    'templatingExtensions.content.filters.examples': '示例',
    'templatingExtensions.content.functions.title': '函数',
    'templatingExtensions.content.functions.notAvailable':
      '未定义全局模板函数。',
    'templatingExtensions.content.functions.metadataAbsent': '函数元数据不可用',
    'templatingExtensions.content.functions.schema.arguments': '参数',
    'templatingExtensions.content.functions.schema.output': '输出',
    'templatingExtensions.content.functions.examples': '示例',
    'templatingExtensions.content.values.title': '值',
    'templatingExtensions.content.values.notAvailable': '未定义全局模板值。',
    'templateTypePicker.title': '类别',
    'templateIntroPage.title': '管理模板',
    'templateIntroPage.subtitle': '编辑、预览和尝试模板、表单和自定义字段',
    'templateFormPage.title': '模板编辑器',
    'templateFormPage.subtitle': '编辑、预览和尝试模板表单',
    'templateCustomFieldPage.title': '自定义字段浏览器',
    'templateCustomFieldPage.subtitle': '编辑、预览和尝试自定义字段',
    'templateEditorPage.title': '模板编辑器',
    'templateEditorPage.subtitle': '编辑、预览和尝试模板及模板表单',
    'templateEditorPage.dryRunResults.title': '试运行结果',
    'templateEditorPage.dryRunResultsList.title': '结果 {{resultId}}',
    'templateEditorPage.dryRunResultsList.downloadButtonTitle': '下载为 .zip',
    'templateEditorPage.dryRunResultsList.deleteButtonTitle': '删除结果',
    'templateEditorPage.dryRunResultsView.tab.files': '文件',
    'templateEditorPage.dryRunResultsView.tab.log': '日志',
    'templateEditorPage.dryRunResultsView.tab.output': '输出',
    'templateEditorPage.taskStatusStepper.skippedStepTitle': '已跳过',
    'templateEditorPage.customFieldExplorer.selectFieldLabel':
      '选择自定义字段扩展',
    'templateEditorPage.customFieldExplorer.fieldForm.title': '字段选项',
    'templateEditorPage.customFieldExplorer.fieldForm.applyButtonTitle': '应用',
    'templateEditorPage.customFieldExplorer.fieldPreview.title': '字段预览',
    'templateEditorPage.customFieldExplorer.preview.title': '模板规格',
    'templateEditorPage.templateEditorBrowser.closeConfirmMessage':
      '您确定吗？未保存的更改将丢失',
    'templateEditorPage.templateEditorBrowser.saveIconTooltip': '保存所有文件',
    'templateEditorPage.templateEditorBrowser.reloadIconTooltip':
      '重新加载目录',
    'templateEditorPage.templateEditorBrowser.closeIconTooltip': '关闭目录',
    'templateEditorPage.templateEditorIntro.title': '选择以下选项之一开始',
    'templateEditorPage.templateEditorIntro.loadLocal.title': '加载模板目录',
    'templateEditorPage.templateEditorIntro.loadLocal.description':
      '加载本地模板目录，允许您编辑并尝试执行自己的模板。',
    'templateEditorPage.templateEditorIntro.loadLocal.unsupportedTooltip':
      '仅在某些基于 Chromium 的浏览器且页面通过 HTTPS 加载时受支持',
    'templateEditorPage.templateEditorIntro.createLocal.title': '创建新模板',
    'templateEditorPage.templateEditorIntro.createLocal.description':
      '创建本地模板目录，允许您编辑并尝试执行自己的模板。',
    'templateEditorPage.templateEditorIntro.createLocal.unsupportedTooltip':
      '仅在某些基于 Chromium 的浏览器且页面通过 HTTPS 加载时受支持',
    'templateEditorPage.templateEditorIntro.formEditor.title': '模板表单操场',
    'templateEditorPage.templateEditorIntro.formEditor.description':
      '预览和编辑模板表单，可以使用示例模板或通过编目加载模板。',
    'templateEditorPage.templateEditorIntro.fieldExplorer.title':
      '自定义字段浏览器',
    'templateEditorPage.templateEditorIntro.fieldExplorer.description':
      '查看和使用已安装的自定义字段扩展。',
    'templateEditorPage.templateEditorTextArea.saveIconTooltip': '保存文件',
    'templateEditorPage.templateEditorTextArea.refreshIconTooltip':
      '重新加载文件',
    'templateEditorPage.templateEditorTextArea.emptyStateParagraph':
      '请在文件菜单中选择一个动作。',
    'templateEditorPage.templateFormPreviewer.title': '加载现有模板',
    'templateListPage.title': '创建新组件',
    'templateListPage.subtitle': '使用组织中的标准模板创建新的软件组件',
    'templateListPage.pageTitle': '创建新组件',
    'templateListPage.templateGroups.defaultTitle': '模板',
    'templateListPage.templateGroups.otherTitle': '其他模板',
    'templateListPage.contentHeader.registerExistingButtonTitle':
      '注册现有组件',
    'templateListPage.contentHeader.supportButtonTitle':
      '使用标准模板创建新的软件组件。不同的模板创建不同类型的组件（服务、网站、文档...）。',
    'templateListPage.additionalLinksForEntity.viewTechDocsTitle': '查看文档',
    'templateWizardPage.title': '创建新组件',
    'templateWizardPage.subtitle': '使用组织中的标准模板创建新的软件组件',
    'templateWizardPage.pageTitle': '创建新组件',
    'templateWizardPage.pageContextMenu.editConfigurationTitle': '编辑配置',
    'templateEditorToolbar.customFieldExplorerTooltip': '自定义字段浏览器',
    'templateEditorToolbar.installedActionsDocumentationTooltip':
      '已安装动作文档',
    'templateEditorToolbar.templatingExtensionsDocumentationTooltip':
      '模板扩展文档',
    'templateEditorToolbar.addToCatalogButton': '发布',
    'templateEditorToolbar.addToCatalogDialogTitle': '发布更改',
    'templateEditorToolbar.addToCatalogDialogContent.stepsIntroduction':
      '按照以下说明创建或更新模板：',
    'templateEditorToolbar.addToCatalogDialogContent.stepsListItems':
      '将模板文件保存在本地目录中\n向新的或现有的 git 仓库创建拉取请求\n如果模板已存在，一旦拉取请求合并，更改将反映在软件编目中\n但如果您正在创建新模板，请按照下面链接的文档将新的模板仓库注册到软件编目中',
    'templateEditorToolbar.addToCatalogDialogActions.documentationButton':
      '转到文档',
    'templateEditorToolbarFileMenu.button': '文件',
    'templateEditorToolbarFileMenu.options.openDirectory': '打开模板目录',
    'templateEditorToolbarFileMenu.options.createDirectory': '创建模板目录',
    'templateEditorToolbarFileMenu.options.closeEditor': '关闭模板编辑器',
    'templateEditorToolbarTemplatesMenu.button': '模板',
  },
});

export default zh;
