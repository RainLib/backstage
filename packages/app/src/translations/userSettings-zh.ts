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
import { userSettingsTranslationRef } from '@backstage/plugin-user-settings/alpha';

const zh = createTranslationMessages({
  ref: userSettingsTranslationRef,
  full: false,
  messages: {
    'languageToggle.title': '语言',
    'languageToggle.description': '更改界面显示语言',
    'languageToggle.select': '选择语言 {{language}}',
    'themeToggle.title': '主题',
    'themeToggle.description': '更改主题模式',
    'themeToggle.select': '选择 {{theme}}',
    'themeToggle.selectAuto': '选择自动主题',
    'themeToggle.names.light': '浅色',
    'themeToggle.names.dark': '深色',
    'themeToggle.names.auto': '自动',
    'signOutMenu.title': '登出',
    'signOutMenu.moreIconTitle': '更多',
    'pinToggle.title': '固定侧边栏',
    'pinToggle.description': '防止侧边栏折叠',
    'pinToggle.switchTitles.unpin': '取消固定侧边栏',
    'pinToggle.switchTitles.pin': '固定侧边栏',
    'pinToggle.ariaLabelTitle': '侧边栏固定开关',
    'identityCard.title': 'Backstage 身份',
    'identityCard.noIdentityTitle': '无 Backstage 身份',
    'identityCard.userEntity': '用户实体',
    'identityCard.ownershipEntities': '所有权实体',
    'defaultProviderSettings.description':
      '提供对 {{provider}} API 和身份的身份验证',
    'emptyProviders.title': '无身份验证提供者',
    'emptyProviders.description':
      '您可以向 Backstage 添加身份验证提供者，这将允许您使用这些提供者来验证自己的身份。',
    'emptyProviders.action.title':
      '打开 app-config.yaml 并按照下方突出显示的内容进行更改：',
    'emptyProviders.action.readMoreButtonTitle': '阅读更多',
    'providerSettingsItem.title.signIn': '登录到 {{title}}',
    'providerSettingsItem.title.signOut': '从 {{title}} 登出',
    'providerSettingsItem.buttonTitle.signIn': '登录',
    'providerSettingsItem.buttonTitle.signOut': '登出',
    'authProviders.title': '可用提供者',
    'defaultSettingsPage.tabsTitle.general': '常规',
    'defaultSettingsPage.tabsTitle.authProviders': '身份验证提供者',
    'defaultSettingsPage.tabsTitle.featureFlags': '功能标志 (Feature Flags)',
    'featureFlags.title': '功能标志',
    'featureFlags.description': '切换功能标志时请刷新页面',
    'featureFlags.emptyFlags.title': '无功能标志',
    'featureFlags.emptyFlags.description':
      '功能标志使插件能够在 Backstage 中注册功能供用户选择开启。您可以使用它在代码中拆分逻辑进行手动 A/B 测试等。',
    'featureFlags.emptyFlags.action.title':
      '下方突出了如何添加功能标志的示例：',
    'featureFlags.emptyFlags.action.readMoreButtonTitle': '阅读更多',
    'featureFlags.filterTitle': '过滤',
    'featureFlags.clearFilter': '清除过滤器',
    'featureFlags.flagItem.title.disable': '禁用',
    'featureFlags.flagItem.title.enable': '启用',
    'featureFlags.flagItem.subtitle.registeredInApplication':
      '在应用程序中注册',
    'featureFlags.flagItem.subtitle.registeredInPlugin':
      '在 {{pluginId}} 插件中注册',
    'settingsLayout.title': '设置',
    sidebarTitle: '设置',
    'profileCard.title': '个人资料',
    'appearanceCard.title': '外观',
  },
});

export default zh;
