import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'secure-pdf',
    compatibilityDate: '2026-06-04',
    entrypoint: '../worker/src/index.ts',
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*', '/openapi.json', '/__/auth', '/__/auth/*', '/__/firebase/*'],
    },
    domains: ['securepdf.takumi-tokunaga.com'],
    env: {
      FIREBASE_AUTH_ORIGIN: bindings.text('https://authapi-tt-20260607.firebaseapp.com'),
      ASSETS: bindings.assets(),
    },
  },
})
