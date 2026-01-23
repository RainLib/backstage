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
import { orgTranslationRef } from '@backstage/plugin-org/alpha';

const zh = createTranslationMessages({
  ref: orgTranslationRef,
  full: false,
  messages: {
    'groupProfileCard.groupNotFound': '未找到组',
    'groupProfileCard.editIconButtonTitle': '编辑元数据',
    'groupProfileCard.refreshIconButtonTitle': '调度实体刷新',
    'groupProfileCard.refreshIconButtonAriaLabel': '刷新',
    'groupProfileCard.listItemTitle.entityRef': '实体引用',
    'groupProfileCard.listItemTitle.email': '电子邮件',
    'groupProfileCard.listItemTitle.parentGroup': '父组',
    'groupProfileCard.listItemTitle.childGroups': '子组',
    'membersListCard.title': '成员',
    'membersListCard.subtitle': '属于 {{groupName}}',
    'membersListCard.paginationLabel': ', 第 {{page}} 页 (共 {{nbPages}} 页)',
    'membersListCard.noMembersDescription': '此组没有成员。',
    'membersListCard.aggregateMembersToggle.directMembers': '直接成员',
    'membersListCard.aggregateMembersToggle.aggregatedMembers': '汇总成员',
    'membersListCard.aggregateMembersToggle.ariaLabel': '用户类型切换',
    'ownershipCard.title': '所有权',
    'ownershipCard.aggregateRelationsToggle.directRelations': '直接关系',
    'ownershipCard.aggregateRelationsToggle.aggregatedRelations': '汇总关系',
    'ownershipCard.aggregateRelationsToggle.ariaLabel': '所有权类型切换',
    'userProfileCard.userNotFound': '未找到用户',
    'userProfileCard.editIconButtonTitle': '编辑元数据',
    'userProfileCard.listItemTitle.email': '电子邮件',
    'userProfileCard.listItemTitle.memberOf': '成员属于',
    'userProfileCard.moreGroupButtonTitle': '...更多 ({{number}})',
    'userProfileCard.allGroupDialog.title': '所有 {{name}} 的组：',
    'userProfileCard.allGroupDialog.closeButtonTitle': '关闭',
  },
});

export default zh;
