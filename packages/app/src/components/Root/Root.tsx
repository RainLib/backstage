/*
 * Copyright 2020 The Backstage Authors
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

import { PropsWithChildren } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import HomeIcon from '@material-ui/icons/Home';
import CreateComponentIcon from '@material-ui/icons/AddCircleOutline';
import SearchIcon from '@material-ui/icons/Search';
import MenuIcon from '@material-ui/icons/Menu';
import LogoFull from './LogoFull';
import LogoIcon from './LogoIcon';
import {
  Settings as SidebarSettings,
  UserSettingsSignInAvatar,
} from '@backstage/plugin-user-settings';
import { SidebarSearchModal } from '@backstage/plugin-search';
import {
  Link,
  Sidebar,
  sidebarConfig,
  SidebarDivider,
  SidebarGroup,
  SidebarItem,
  SidebarPage,
  SidebarScrollWrapper,
  SidebarSpace,
  SidebarSubmenu,
  SidebarSubmenuItem,
  useSidebarOpenState,
} from '@backstage/core-components';
import { MyGroupsSidebarItem } from '@backstage/plugin-org';
import { SearchModal } from '../search/SearchModal';
import { useApp } from '@backstage/core-plugin-api';
import BuildIcon from '@material-ui/icons/Build';
import { NotificationsSidebarItem } from '@backstage/plugin-notifications';
import UpdateIcon from '@material-ui/icons/Update';
import CategoryIcon from '@material-ui/icons/Category';
import { useTranslationRef } from '@backstage/core-plugin-api/alpha';
import { appTranslationRef } from '../../translations/app';

const useSidebarLogoStyles = makeStyles({
  root: {
    width: sidebarConfig.drawerWidthClosed,
    height: 3 * sidebarConfig.logoHeight,
    display: 'flex',
    flexFlow: 'row nowrap',
    alignItems: 'center',
    marginBottom: -14,
  },
  link: {
    width: sidebarConfig.drawerWidthClosed,
    marginLeft: 24,
  },
});

const SidebarLogo = () => {
  const classes = useSidebarLogoStyles();
  const { isOpen } = useSidebarOpenState();

  return (
    <div className={classes.root}>
      <Link to="/" underline="none" className={classes.link} aria-label="Home">
        {isOpen ? <LogoFull /> : <LogoIcon />}
      </Link>
    </div>
  );
};

export const Root = ({ children }: PropsWithChildren<{}>) => {
  const { t } = useTranslationRef(appTranslationRef);
  return (
    <SidebarPage>
      <Sidebar>
        <SidebarLogo />
        <SidebarGroup
          label={t('sidebar.search')}
          icon={<SearchIcon />}
          to="/search"
        >
          <SidebarSearchModal>
            {({ toggleModal }) => <SearchModal toggleModal={toggleModal} />}
          </SidebarSearchModal>
        </SidebarGroup>
        <SidebarDivider />
        <SidebarGroup label={t('sidebar.menu')} icon={<MenuIcon />}>
          {/* Global nav, not org-specific */}
          <SidebarItem icon={HomeIcon} to="home" text={t('sidebar.home')} />
          <SidebarItem icon={CategoryIcon} to="/" text={t('sidebar.catalog')}>
            <SidebarSubmenu title={t('sidebar.catalog')}>
              <SidebarSubmenuItem
                title={t('sidebar.catalog.domains')}
                to="catalog?filters[kind]=domain"
                icon={useApp().getSystemIcon('kind:domain')}
              />
              <SidebarSubmenuItem
                title={t('sidebar.catalog.systems')}
                to="catalog?filters[kind]=system"
                icon={useApp().getSystemIcon('kind:system')}
              />
              <SidebarSubmenuItem
                title={t('sidebar.catalog.components')}
                to="catalog?filters[kind]=component"
                icon={useApp().getSystemIcon('kind:component')}
              />
              <SidebarSubmenuItem
                title={t('sidebar.catalog.apis')}
                to="catalog?filters[kind]=api"
                icon={useApp().getSystemIcon('kind:api')}
              />
              <SidebarDivider />
              <SidebarSubmenuItem
                title={t('sidebar.catalog.resources')}
                to="catalog?filters[kind]=resource"
                icon={useApp().getSystemIcon('kind:resource')}
              />
              <SidebarDivider />
              <SidebarSubmenuItem
                title={t('sidebar.catalog.groups')}
                to="catalog?filters[kind]=group"
                icon={useApp().getSystemIcon('kind:group')}
              />
              <SidebarSubmenuItem
                title={t('sidebar.catalog.users')}
                to="catalog?filters[kind]=user"
                icon={useApp().getSystemIcon('kind:user')}
              />
            </SidebarSubmenu>
          </SidebarItem>
          <MyGroupsSidebarItem
            singularTitle={t('sidebar.mySquad')}
            pluralTitle={t('sidebar.mySquads')}
            icon={useApp().getSystemIcon('group')!}
          />
          <SidebarItem
            icon={useApp().getSystemIcon('kind:api')!}
            to="api-docs"
            text={t('sidebar.apis')}
          />
          <SidebarItem
            icon={useApp().getSystemIcon('docs')!}
            to="docs"
            text={t('sidebar.docs')}
          />
          <SidebarItem
            icon={CreateComponentIcon}
            to="create"
            text={t('sidebar.create')}
          />
          {/* End global nav */}
          <SidebarDivider />
          <SidebarScrollWrapper>
            <SidebarItem
              icon={UpdateIcon}
              to="catalog-unprocessed-entities"
              text={t('sidebar.unprocessedEntities')}
            />
          </SidebarScrollWrapper>
        </SidebarGroup>
        <SidebarSpace />
        <SidebarDivider />
        <NotificationsSidebarItem />
        <SidebarDivider />
        <SidebarGroup
          label={t('sidebar.settings')}
          icon={<UserSettingsSignInAvatar />}
          to="/settings"
        >
          <SidebarSettings />
          <SidebarItem
            icon={BuildIcon}
            to="devtools"
            text={t('sidebar.devtools')}
          />
        </SidebarGroup>
      </Sidebar>
      {children}
    </SidebarPage>
  );
};
