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
import { catalogTranslationRef } from '@backstage/plugin-catalog/alpha';

const zh = createTranslationMessages({
  ref: catalogTranslationRef,
  full: false,
  messages: {
    'indexPage.title': '{{orgName}} 软件编目',
    'indexPage.createButtonTitle': '创建',
    'indexPage.supportButtonContent': '编目中所有的软件实体',
    'aboutCard.title': '关于',
    'aboutCard.refreshButtonTitle': '调度实体刷新',
    'aboutCard.editButtonTitle': '编辑元数据',
    'aboutCard.createSimilarButtonTitle': '创建类似的组件',
    'aboutCard.refreshScheduledMessage': '刷新已调度',
    'aboutCard.launchTemplate': '启动模板',
    'aboutCard.viewTechdocs': '查看文档',
    'aboutCard.viewSource': '查看源码',
    'aboutCard.descriptionField.label': '描述',
    'aboutCard.descriptionField.value': '暂无描述',
    'aboutCard.ownerField.label': '负责人',
    'aboutCard.ownerField.value': '无负责人',
    'aboutCard.domainField.label': '域',
    'aboutCard.domainField.value': '无域',
    'aboutCard.systemField.label': '系统',
    'aboutCard.systemField.value': '无系统',
    'aboutCard.parentComponentField.label': '父组件',
    'aboutCard.parentComponentField.value': '无父组件',
    'aboutCard.typeField.label': '类型',
    'aboutCard.lifecycleField.label': '生命周期',
    'aboutCard.tagsField.label': '标签',
    'aboutCard.tagsField.value': '无标签',
    'aboutCard.targetsField.label': '目标',
    'searchResultItem.lifecycle': '生命周期',
    'searchResultItem.Owner': '负责人',
    'catalogTable.warningPanelTitle': '无法获取编目实体。',
    'catalogTable.viewActionTitle': '查看',
    'catalogTable.editActionTitle': '编辑',
    'catalogTable.starActionTitle': '添加到收藏',
    'catalogTable.unStarActionTitle': '从收藏中移除',
    'dependencyOfComponentsCard.title': '依赖此实体的组件',
    'dependencyOfComponentsCard.emptyMessage': '没有组件依赖此组件',
    'dependsOnComponentsCard.title': '此实体依赖的组件',
    'dependsOnComponentsCard.emptyMessage': '此组件不依赖于任何其他组件',
    'dependsOnResourcesCard.title': '此实体依赖的资源',
    'dependsOnResourcesCard.emptyMessage': '此组件不依赖于任何资源',
    'entityContextMenu.copiedMessage': '已复制！',
    'entityContextMenu.moreButtonTitle': '更多',
    'entityContextMenu.inspectMenuTitle': '检查实体',
    'entityContextMenu.copyURLMenuTitle': '复制实体 URL',
    'entityContextMenu.unregisterMenuTitle': '注销实体',
    'entityLabelsCard.title': '标签',
    'entityLabelsCard.emptyDescription':
      '此实体未定义标签。您可以按如下示例将标签添加到实体的 YAML 中：',
    'entityLabelsCard.readMoreButtonTitle': '阅读更多',
    'entityLabels.warningPanelTitle': '未找到实体',
    'entityLabels.ownerLabel': '负责人',
    'entityLabels.lifecycleLabel': '生命周期',
    'entityLinksCard.title': '链接',
    'entityLinksCard.emptyDescription':
      '此实体未定义链接。您可以按如下示例将链接添加到实体的 YAML 中：',
    'entityLinksCard.readMoreButtonTitle': '阅读更多',
    'entityNotFound.title': '未找到实体',
    'entityNotFound.description': '想帮助我们构建这个吗？查看我们的入门文档。',
    'entityNotFound.docButtonTitle': '文档',
    'deleteEntity.dialogTitle': '您确定要删除此实体吗？',
    'deleteEntity.deleteButtonTitle': '删除',
    'deleteEntity.cancelButtonTitle': '取消',
    'deleteEntity.description':
      '此实体未被任何位置引用，因此不会接收更新。点击此处将其删除。',
    entityProcessingErrorsDescription: '以下错误来源于',
    entityRelationWarningDescription:
      '此实体与其他实体有关联，但在编目中找不到这些实体。找不到的实体是：',
    'hasComponentsCard.title': '包含的组件',
    'hasComponentsCard.emptyMessage': '没有组件属于此系统',
    'hasResourcesCard.title': '包含的资源',
    'hasResourcesCard.emptyMessage': '没有资源属于此系统',
    'hasSubcomponentsCard.title': '包含的子组件',
    'hasSubcomponentsCard.emptyMessage': '没有子组件属于此组件',
    'hasSubdomainsCard.title': '包含的子域',
    'hasSubdomainsCard.emptyMessage': '没有子域属于此域',
    'hasSystemsCard.title': '包含的系统',
    'hasSystemsCard.emptyMessage': '没有系统属于此域',
    'relatedEntitiesCard.emptyHelpLinkTitle': '了解如何更改此设置',
    'systemDiagramCard.title': '系统图',
    'systemDiagramCard.description': '使用双指拨动和缩放来浏览图形。',
    'systemDiagramCard.edgeLabels.partOf': '属于',
    'systemDiagramCard.edgeLabels.provides': '提供',
    'systemDiagramCard.edgeLabels.dependsOn': '依赖于',
  },
});

export default zh;
