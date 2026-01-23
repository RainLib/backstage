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
import { kubernetesClusterTranslationRef } from '@backstage/plugin-kubernetes-cluster/alpha';

const zh = createTranslationMessages({
  ref: kubernetesClusterTranslationRef,
  full: false,
  messages: {
    'kubernetesClusterContentPage.permissionAlert.title': '需要权限',
    'kubernetesClusterContentPage.permissionAlert.message':
      "要查看 Kubernetes 对象，请联系您的门户管理员以授予您 'kubernetes.clusters.read' 权限。",
  },
});

export default zh;
