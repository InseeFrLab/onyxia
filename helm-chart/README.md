# Onyxia Helm Chart  

Onyxia is distributed as a [Helm](https://helm.sh/) Package.  

> ⬆️ Migrating from an older version? Checkout [the migration guides](https://docs.onyxia.sh/migration-guides)

> The links in this README are automatically updated.  
> You can trust that they'll point to the correct references for this specific version.  

## Installation

These instructions are just the gist for a comprehensive, step-by-step, installation guide
please refer to [the installation guide](https://docs.onyxia.sh).  

```bash
helm repo add onyxia https://InseeFrLab.github.io/onyxia

cat << EOF > ./onyxia-values.yaml
ingress:
  enabled: true
  hosts:
    - host: datalab.my-domain.net
EOF

helm install onyxia onyxia/onyxia --version "12.0.0" -f onyxia-values.yaml
```

To expose Onyxia with the Kubernetes Gateway API instead of an Ingress, use an `HTTPRoute`.
The `parentRefs` entries must point to the `Gateway` already configured by your cluster administrator:

```bash
cat << EOF > ./onyxia-values.yaml
httpRoute:
  enabled: true
  parentRefs:
    - name: onyxia-gateway
      namespace: infra-gateway
      sectionName: web
  hostnames:
    - datalab.my-domain.net
EOF

helm install onyxia onyxia/onyxia --version "12.0.0" -f onyxia-values.yaml
```

### Using the Keycloak Theme (Optional)

If you use [Keycloak](https://www.keycloak.org/) as OIDC provider you can use the Onyxia theme.  
When you update Onyxia, don't forget to also update the Keycloak theme.  

```bash
helm repo add codecentric https://codecentric.github.io/helm-charts

cat << EOF > ./keycloak-values.yaml
# ... See https://docs.onyxia.sh/#enabling-user-authentication
extraInitContainers: |
  - name: realm-ext-provider
    image: curlimages/curl
    imagePullPolicy: IfNotPresent
    command:
      - sh
    args:
      - -c
      - |
        curl -L -f -S -o /extensions/onyxia.jar https://github.com/InseeFrLab/onyxia/releases/download/v12.0.0/keycloak-theme.jar
    volumeMounts:
      - name: extensions
        mountPath: /extensions
extraVolumeMounts: |
  - name: extensions
    mountPath: /opt/jboss/keycloak/standalone/deployments
extraVolumes: |
  - name: extensions
    emptyDir: {}
# ...
EOF

helm install keycloak codecentric/keycloak -f keycloak-values.yaml
```

After that, you should be able to select *onyxia* as *Login Theme*.  

![image](https://github.com/InseeFrLab/onyxia/assets/6702424/e53ac4cf-1787-406d-b360-e61de41d2607)  

> NOTE: You can enable the theme at the realm level or at the onyxia client level.  

## Configuration

Documentation reference for the available configuration parameter of the Onyxia Helm Chart.

The chart deploys the API by default and configures the web application to reach it at `/api`.
To deploy the web application without a backend (for S3 standalone mode), disable the API:

```yaml
api:
  enabled: false
```

-   [The REST API (`api`)](https://github.com/InseeFrLab/onyxia-api/blob/v5.0.0/README.md#configuration)
-   [The Onboarding API (`onboarding`)](https://github.com/onyxia-datalab/onyxia-backend/blob/v1.0.0/onboarding/README.md#environment-variables)
-   [The Web Application (`web`)](https://github.com/InseeFrLab/onyxia/blob/web-v5.10.1/web/.env)

When `api.enabled` is `true`, the chart forwards `api.regions[0].data.S3`,
`api.regions[0].AI` and `api.regions[0].gitProviders` to the web application's `S3`,
`AI` and `GIT_PROVIDERS` environment variables as JSON. Only the first region is used.
Explicit `web.env.S3`, `web.env.AI` and `web.env.GIT_PROVIDERS` values take precedence
independently, including empty strings.

### Single namespace and multi namespace

The API RBAC and the onboarding are derived from `api.regions[0].services`. Without
`api.regions`, the API uses its embedded default region, which is single namespace
with `serviceAccount` authentication: the API gets a `RoleBinding` to `admin` in the
release namespace, and nothing is created at the cluster level.

To switch to multi namespace, set `singleNamespace: false` in your region. The chart
then defaults the authentication mode to `serviceAccountInTargetNamespace`, passes it
to the API, deploys the onboarding and creates the required `ClusterRole` and
`ClusterRoleBinding`:

```yaml
api:
  regions:
    - id: kub
      services:
        singleNamespace: false
```

With `serviceAccountInTargetNamespace`, the onboarding creates an `onyxia-local`
service account bound to `admin` in each user and group namespace, and the API only
has the right to impersonate it. The API never gets cluster wide permissions on the
workloads.

| `singleNamespace` | `authenticationMode`                         | API service account                                 | Onboarding |
| ----------------- | -------------------------------------------- | --------------------------------------------------- | ---------- |
| `true` (default)  | not set or `serviceAccount`                  | `RoleBinding` to `admin`, in the release namespace  | disabled   |
| `false`           | not set or `serviceAccountInTargetNamespace` | `ClusterRole` + `ClusterRoleBinding`, impersonation | enabled    |
| `false`           | `serviceAccount`                             | `ClusterRoleBinding` to `cluster-admin`             | enabled    |
| any               | `impersonate`, `tokenPassthrough`            | nothing, configure it with the values below         | if `false` |

If you change `targetNamespaceServiceAccount` in the region, change the service account
name in `onboarding.env.onboarding.namespaceResources` and in the `resourceNames` of
`api.clusterRole.rules` accordingly.

To override what is derived, set `api.roleBinding.create`, `api.clusterRole.create`,
`api.clusterRoleBinding.create` or `onboarding.enabled` to `true` or `false`.

For example, AI and the Git integration can be configured alongside the other regional services:

```yaml
api:
  regions:
    - AI:
        providers:
          - name: Open WebUI
            providerType: openai-compatible
            apiBase: https://open-webui.my-domain.net/api
            authentification:
              type: api-key
              obtentionMethod: open-webui-oidc-token-exchange
      gitProviders:
        providers:
          - type: github
            url: https://github.com
            authentication:
              ui:
                type: personal-access-token
              service:
                type: personal-access-token
```

Below is a sample `onyxia-values.yaml` file that illustrates where to specify the `api` and `web` configuration parameters.

```diff
+web:
+    env:
+      HEADER_LOGO=https://example.com/logo.svg
+      HEADER_TEXT_BOLD=Your organization
+      TERMS_OF_SERVICES: |
+        {
+          en: "https://sspcloud.fr/tos_en.md",
+          fr: "https://sspcloud.fr/tos_fr.md",
+        }
+api:
+    env:
+      authentication.mode: openidconnect
+      oidc.issuer-uri: "https://auth.lab.my-domain.net/auth/realms/datalab"
+      oidc.clientID: "onyxia"
+    regions:
+      [
+          {
+              "id":"demo",
+              "name":"Demo",
+              # ...
```

Ingress example:

```yaml
ingress:
  enabled: true
  hosts:
    - host: datalab.yourdomain.com
```

HTTPRoute example:

```yaml
httpRoute:
  enabled: true
  parentRefs:
    # Reference the Gateway configured by your cluster administrator.
    - name: onyxia-gateway
  hostnames:
    - datalab.yourdomain.com
```

## Catalogs `x-onyxia` specifications

If you are building your own service catalog for Onyxia ([learn how](https://docs.onyxia.sh/catalog-of-services)).  
Here are defined the onyxia reserved parameter and the structure of the dynamic context:

[`values.schema.json` `"x-onyxia"` specifications](https://github.com/InseeFrLab/onyxia/blob/web-v5.10.1/web/src/core/ports/OnyxiaApi/XOnyxia.ts)
