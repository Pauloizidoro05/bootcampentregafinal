# Entrega II — Testes E2E containerizados com Playwright

Este repositório (gerado a partir do pacote enviado) adiciona:
- Dockerfile e docker-compose.yml para executar testes E2E em container Playwright (Chromium).
- scripts/build-extension.mjs que empacota `dist/extension.zip`.
- Suíte de testes Playwright em `tests/`.
- Workflow GitHub Actions em `.github/workflows/ci.yml` que publica `playwright-report` e `dist/extension.zip`.

## Como usar localmente

1. Instalar dependências (node 20+):
```bash
npm ci
npx playwright install --with-deps chromium
npm run build
npm run test:e2e
```

2. Usar Docker Compose (recomendado para testes idênticos ao CI):
```bash
docker compose build
docker compose run --rm e2e
```

3. Ver relatórios:
```bash
npx playwright show-report
# ou abrir playwright-report/index.html na sua máquina
```

## O que foi adicionado
- Dockerfile (base: mcr.microsoft.com/playwright)
- docker-compose.yml
- scripts/build-extension.mjs
- tests/playwright.config.ts
- tests/extension.spec.ts
- .github/workflows/ci.yml
- package.json atualizado (devDependencies e scripts)

> Observação: o container e o CI precisam de acesso à internet para baixar dependências e navegadores.


## Release automática

O workflow cria uma *release* quando você pushar uma tag do tipo `v*` (por exemplo `v1.0.0`), ou quando executar o workflow manualmente (Workflow → Run workflow) e informar o `tag` de release. O arquivo `dist/extension.zip` será anexado à release.

> Observação: o token `GITHUB_TOKEN` provido automaticamente pelo Actions é usado para criar a release; para publicar em contas/organizações com políticas específicas, ajuste as permissões do token nas configurações do repositório.
