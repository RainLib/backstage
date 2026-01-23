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
import { catalogReactTranslationRef } from '@backstage/plugin-catalog-react/alpha';

const zh = createTranslationMessages({
  ref: catalogReactTranslationRef,
  full: false,
  messages: {
    'catalogFilter.title': '过滤器',
    'catalogFilter.buttonTitle': '过滤器',
    'entityKindPicker.title': '种类 (Kind)',
    'entityKindPicker.errorMessage': '加载实体种类失败',
    'entityLifecyclePicker.title': '生命周期',
    'entityNamespacePicker.title': '命名空间',
    'entityOwnerPicker.title': '负责人',
    'entityProcessingStatusPicker.title': '处理状态',
    'entityTagPicker.title': '标签',
    'entityPeekAheadPopover.title': '深入查看实体以查看所有标签。',
    'entityPeekAheadPopover.emailCardAction.title': '发送邮件至 {{email}}',
    'entityPeekAheadPopover.emailCardAction.subTitle': 'mailto {{email}}',
    'entityPeekAheadPopover.emailCardAction.ariaLabel': '邮件',
    'entityPeekAheadPopover.entityCardActionsAriaLabel': '显示',
    'entityPeekAheadPopover.entityCardActionsTitle': '显示详情',
    'entitySearchBar.placeholder': '搜索',
    'entityTypePicker.title': '类型',
    'entityTypePicker.errorMessage': '加载实体类型失败',
    'entityTypePicker.optionAllTitle': '全部',
    'favoriteEntity.addToFavorites': '添加到收藏',
    'favoriteEntity.removeFromFavorites': '从收藏中移除',
    'inspectEntityDialog.title': '实体检查器',
    'inspectEntityDialog.closeButtonTitle': '关闭',
    'inspectEntityDialog.ancestryPage.title': '世系 (Ancestry)',
    'inspectEntityDialog.ancestryPage.description':
      '这是当前实体之上实体的世系 - 即向下到当前实体的实体链，其中 {{processorsLink}} 子实体最终导致当前实体的存在。注意，这与“关系”是完全不同的机制。',
    'inspectEntityDialog.ancestryPage.processorsLink': '处理器发射的',
    'inspectEntityDialog.colocatedPage.title': '同位实体 (Colocated)',
    'inspectEntityDialog.colocatedPage.description':
      '这些是与此实体位于同一位置的实体 - 即它们起源于同一数据源（例如来自同一 YAML 文件），或来自同一源（例如最初注册的 URL）。',
    'inspectEntityDialog.colocatedPage.alertNoLocation': '实体没有位置信息。',
    'inspectEntityDialog.colocatedPage.alertNoEntity': '此位置没有其他实体。',
    'inspectEntityDialog.colocatedPage.locationHeader': '在同一位置',
    'inspectEntityDialog.colocatedPage.originHeader': '在同一源',
    'inspectEntityDialog.jsonPage.title': '实体数据 (JSON)',
    'inspectEntityDialog.jsonPage.description':
      '这是从编目中接收到的 JSON 格式的原始实体数据。',
    'inspectEntityDialog.overviewPage.title': '概览',
    'inspectEntityDialog.overviewPage.relation.title': '关系',
    'inspectEntityDialog.overviewPage.status.title': '状态',
    'inspectEntityDialog.overviewPage.identity.title': '身份',
    'inspectEntityDialog.overviewPage.metadata.title': '元数据',
    'inspectEntityDialog.overviewPage.annotations': '注解 (Annotations)',
    'inspectEntityDialog.overviewPage.labels': '标签 (Labels)',
    'inspectEntityDialog.overviewPage.tags': '标签 (Tags)',
    'inspectEntityDialog.yamlPage.title': '实体数据 (YAML)',
    'inspectEntityDialog.yamlPage.description':
      '这是从编目中接收到的 YAML 格式的原始实体数据。',
    'inspectEntityDialog.tabNames.overview': '概览',
    'inspectEntityDialog.tabNames.ancestry': '世系',
    'inspectEntityDialog.tabNames.colocated': '同位',
    'inspectEntityDialog.tabNames.json': '原始 JSON',
    'inspectEntityDialog.tabNames.yaml': '原始 YAML',
    'inspectEntityDialog.tabsAriaLabel': '检查器选项',
    'unregisterEntityDialog.title': '您确定要注销此实体吗？',
    'unregisterEntityDialog.cancelButtonTitle': '取消',
    'unregisterEntityDialog.deleteButtonTitle': '删除实体',
    'unregisterEntityDialog.deleteEntitySuccessMessage':
      '已移除实体 {{entityName}}',
    'unregisterEntityDialog.bootstrapState.title':
      '您无法注销此实体，因为它起源于受保护的 Backstage 配置（位置 "{{location}}"）。如果您认为这是一个错误，请联系 {{appTitle}} 集成商。',
    'unregisterEntityDialog.bootstrapState.advancedDescription':
      '您可以选择从编目中删除实体本身。请注意，只有当您知道编目文件已被删除或从其原始位置移动时，才应执行此操作。如果不是这种情况，实体将在目录执行下一轮刷新时很快重新出现。',
    'unregisterEntityDialog.bootstrapState.advancedOptions': '高级选项',
    'unregisterEntityDialog.onlyDeleteStateTitle':
      '此实体似乎不是起源于已注册的位置。因此，您只能选择将其直接从目录中删除。',
    'unregisterEntityDialog.unregisterState.title': '此操作将注销以下实体：',
    'unregisterEntityDialog.unregisterState.subTitle': '位于以下位置：',
    'unregisterEntityDialog.unregisterState.description':
      '要撤消此操作，只需在 {{appTitle}} 中重新注册实体。',
    'unregisterEntityDialog.unregisterState.unregisterButtonTitle': '注销位置',
    'unregisterEntityDialog.unregisterState.advancedOptions': '高级选项',
    'unregisterEntityDialog.unregisterState.advancedDescription':
      '您还可以选择从编目中删除实体本身。请注意，只有当您知道编目文件已被删除或从其原始位置移动时，才应执行此操作。如果不是这种情况，实体将在目录执行下一轮刷新时很快重新出现。',
    'unregisterEntityDialog.errorStateTitle': '内部错误：未知状态',
    'userListPicker.defaultOrgName': '公司',
    'userListPicker.personalFilter.title': '个人',
    'userListPicker.personalFilter.ownedLabel': '拥有的',
    'userListPicker.personalFilter.starredLabel': '收藏的',
    'userListPicker.orgFilterAllLabel': '全部',
    'entityTableColumnTitle.name': '名称',
    'entityTableColumnTitle.system': '系统',
    'entityTableColumnTitle.owner': '负责人',
    'entityTableColumnTitle.type': '类型',
    'entityTableColumnTitle.lifecycle': '生命周期',
    'entityTableColumnTitle.namespace': '命名空间',
    'entityTableColumnTitle.description': '描述',
    'entityTableColumnTitle.tags': '标签',
    'entityTableColumnTitle.targets': '目标',
    'entityTableColumnTitle.title': '标题',
    'entityTableColumnTitle.label': '标签',
    'entityTableColumnTitle.domain': '域',
    'missingAnnotationEmptyState.title': '缺少注解',
    'missingAnnotationEmptyState.readMore': '阅读更多',
    'missingAnnotationEmptyState.annotationYaml':
      '按如下突出显示的示例将注解添加到您的 {{entityKind}} YAML 中：',
    'missingAnnotationEmptyState.generateDescription_one':
      '缺少注解 {{annotations}}。如果您想启用此工具，则需要将该注解添加到您的 {{entityKind}} 中。',
    'missingAnnotationEmptyState.generateDescription_other':
      '缺少注解 {{annotations}}。如果您想启用此工具，则需要将这些注解添加到您的 {{entityKind}} 中。',
  },
});

export default zh;
