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
import { coreComponentsTranslationRef } from '@backstage/core-components/alpha';

const zh = createTranslationMessages({
  ref: coreComponentsTranslationRef,
  full: false,
  messages: {
    'signIn.title': '登录',
    'signIn.loginFailed': '登录失败',
    'signIn.customProvider.title': '自定义用户',
    'signIn.customProvider.subtitle':
      '输入您自己的用户 ID 和凭据。\n 此选择将不会被存储。',
    'signIn.customProvider.userId': '用户 ID',
    'signIn.customProvider.tokenInvalid':
      '令牌不是有效的 OpenID Connect JWT 令牌',
    'signIn.customProvider.continue': '继续',
    'signIn.customProvider.idToken': '令牌 Token (可选)',
    'signIn.guestProvider.title': '访客',
    'signIn.guestProvider.subtitle':
      '以访客身份进入。\n 您将没有经过验证的身份，这意味着某些功能可能无法使用。',
    'signIn.guestProvider.enter': '进入',
    skipToContent: '跳到内容',
    'copyTextButton.tooltipText': '文本已复制到剪贴板',
    'simpleStepper.reset': '重置',
    'simpleStepper.finish': '完成',
    'simpleStepper.next': '下一步',
    'simpleStepper.skip': '跳过',
    'simpleStepper.back': '上一步',
    'errorPage.subtitle': '错误 {{status}}: {{statusMessage}}',
    'errorPage.title': '看来有人搞砸了！',
    'errorPage.goBack': '返回',
    'errorPage.showMoreDetails': '显示更多详情',
    'errorPage.showLessDetails': '显示较少详情',
    'emptyState.missingAnnotation.title': '缺少注解',
    'emptyState.missingAnnotation.actionTitle':
      '按如下突出显示的示例将注解添加到组件 YAML 中：',
    'emptyState.missingAnnotation.readMore': '阅读更多',
    'supportConfig.default.title': '未配置支持',
    'supportConfig.default.linkTitle': '添加 `app.support` 配置项',
    'errorBoundary.title': '请联系 {{slackChannel}} 获取帮助。',
    'oauthRequestDialog.title': '需要登录',
    'oauthRequestDialog.authRedirectTitle':
      '这将触发 HTTP 重定向到 OAuth 登录。',
    'oauthRequestDialog.login': '登录',
    'oauthRequestDialog.rejectAll': '拒绝全部',
    'oauthRequestDialog.message':
      '登录以允许 {{appTitle}} 访问 {{provider}} API 和身份。',
    'supportButton.title': '支持',
    'supportButton.close': '关闭',
    'table.filter.title': '过滤器',
    'table.filter.clearAll': '清除全部',
    'table.filter.placeholder': '全部结果',
    'table.body.emptyDataSourceMessage': '没有记录显示',
    'table.pagination.firstTooltip': '第一页',
    'table.pagination.labelDisplayedRows': '{from}-{to} / {count}',
    'table.pagination.labelRowsSelect': '行',
    'table.pagination.lastTooltip': '最后一页',
    'table.pagination.nextTooltip': '下一步',
    'table.pagination.previousTooltip': '上一步',
    'table.toolbar.search': '过滤',
    'table.header.actions': '动作',
    'alertDisplay.message_one': '({{ count }} 条新消息)',
    'alertDisplay.message_other': '({{ count }} 条新消息)',
    'autoLogout.stillTherePrompt.title': '由于不活动而注销',
    'autoLogout.stillTherePrompt.buttonText': '是的！不要注销我',
    'dependencyGraph.fullscreenTooltip': '切换全屏',
    'proxiedSignInPage.title': '您似乎尚未登录。请尝试重新加载浏览器页面。',
    'logViewer.searchField.placeholder': '搜索',
  },
});

export default zh;
