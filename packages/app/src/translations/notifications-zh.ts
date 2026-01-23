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
import { notificationsTranslationRef } from '@backstage/plugin-notifications/alpha';

const zh = createTranslationMessages({
  ref: notificationsTranslationRef,
  full: false,
  messages: {
    'notificationsPage.title': '通知',
    'notificationsPage.tableTitle.all_one': '全部通知 ({{count}})',
    'notificationsPage.tableTitle.all_other': '全部通知 ({{count}})',
    'notificationsPage.tableTitle.saved_one': '已保存通知 ({{count}})',
    'notificationsPage.tableTitle.saved_other': '已保存通知 ({{count}})',
    'notificationsPage.tableTitle.unread_one': '未读通知 ({{count}})',
    'notificationsPage.tableTitle.unread_other': '未读通知 ({{count}})',
    'notificationsPage.tableTitle.read_one': '已读通知 ({{count}})',
    'notificationsPage.tableTitle.read_other': '已读通知 ({{count}})',
    'filters.title': '过滤器',
    'filters.view.label': '查看',
    'filters.view.unread': '未读通知',
    'filters.view.read': '已读通知',
    'filters.view.saved': '已保存',
    'filters.view.all': '全部',
    'filters.createdAfter.label': '发送于',
    'filters.createdAfter.placeholder': '通知自',
    'filters.createdAfter.last24h': '最近 24 小时',
    'filters.createdAfter.lastWeek': '最近一周',
    'filters.createdAfter.anyTime': '任何时间',
    'filters.sortBy.label': '排序方式',
    'filters.sortBy.placeholder': '排序字段',
    'filters.sortBy.newest': '最新优先',
    'filters.sortBy.oldest': '最早优先',
    'filters.sortBy.topic': '主题',
    'filters.sortBy.origin': '来源',
    'filters.severity.label': '最小严重度',
    'filters.severity.critical': '紧急',
    'filters.severity.high': '高',
    'filters.severity.normal': '普通',
    'filters.severity.low': '低',
    'filters.topic.label': '主题',
    'filters.topic.anyTopic': '任何主题',
    'table.emptyMessage': '暂无记录显示',
    'table.pagination.firstTooltip': '第一页',
    'table.pagination.labelDisplayedRows': '{from}-{to} / {count}',
    'table.pagination.labelRowsSelect': '行',
    'table.pagination.lastTooltip': '最后一页',
    'table.pagination.nextTooltip': '下一页',
    'table.pagination.previousTooltip': '上一页',
    'table.bulkActions.markAllRead': '全部标记为已读',
    'table.bulkActions.markSelectedAsRead': '标记选定为已读',
    'table.bulkActions.returnSelectedAmongUnread': '将选定项返回未读',
    'table.bulkActions.saveSelectedForLater': '保存选定项待以后处理',
    'table.bulkActions.undoSaveForSelected': '撤销选定项的保存',
    'table.confirmDialog.title': '您确定吗？',
    'table.confirmDialog.markAllReadDescription':
      '将 <b>所有</b> 通知标记为 <b>已读</b>。',
    'table.confirmDialog.markAllReadConfirmation': '全标记为已读',
    'table.errors.markAllReadFailed': '无法将所有通知标记为已读',
    'sidebar.title': '通知',
    'sidebar.errors.markAsReadFailed': '无法将通知标记为已读',
    'sidebar.errors.fetchNotificationFailed': '无法获取通知',
    'settings.title': '通知设置',
    'settings.errorTitle': '无法加载设置',
    'settings.noSettingsAvailable': '暂无可用的通知设置，请稍后再试',
    'settings.table.origin': '来源',
    'settings.table.topic': '主题',
    'settings.errors.useNotificationFormat':
      'useNotificationFormat 必须在 NotificationFormatProvider 中使用',
  },
});

export default zh;
