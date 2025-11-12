# UniFi Finance Prototype

Personal finance prototype inspired by Monarch Money. The monorepo bundles a web dashboard (Next.js), an Expo mobile shell, and a NestJS API backed by mock data for Mercado Pago and T-Bank accounts.

## Stack
- **Web**: Next.js 15 + TypeScript with Recharts for the must-have dashboards.
- **Mobile**: Expo (React Native 0.81) consuming the same API.
- **API**: NestJS 11 serving mock accounts, transactions, categories, and dashboard aggregates.
- **Shared**: `@unifi/types` package for strongly typed contracts.
- **Infra**: Docker compose ready for PostgreSQL + Redis when real data replaces the stubs.

## Repository layout
```
apps/
  api/        NestJS service with modules for accounts, transactions, categories, dashboard
  web/        Next.js app router dashboard UI with charts
  mobile/     Expo client showing the core KPIs and latest activity
packages/
  types/      Shared domain models (Account, Transaction, Budget, etc.)
docker-compose.yml  Future Postgres/Redis services
```

## Getting started
1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Environment files**
   - `apps/web/.env.example` → copy to `.env.local` (set `NEXT_PUBLIC_API_URL`)
   - `apps/mobile/.env.example` → copy to `.env` or use Expo secrets (`EXPO_PUBLIC_API_URL`)
   - `apps/api/.env.example` → copy to `.env` if you want to override `PORT`/origins.
3. **Run services (three terminals)**
   ```bash
   npm run dev:api      # NestJS on http://localhost:4000
   npm run dev:web      # Next.js on http://localhost:3000
   npm run dev:mobile   # Expo dev client
   ```
4. (Optional) `docker-compose up -d` if you want local Postgres + Redis ready before wiring Prisma.

## API surface
- `GET /health` simple heartbeat
- `GET /accounts` and `GET /accounts/:id`
- `GET /transactions?accountId=&direction=&limit=`
- `GET /categories`
- `GET /dashboard/overview` → `{ overview: { netWorth, cashFlow, balanceTrend, categoryDistribution }, budgets }`

## Current status

- **Web**: Next.js dashboard с сайдбаром/темой, страницей счетов (группы/таблица + drawer) и переработанной страницей транзакций (фильтры через оверлей, компактные summary, детальный drawer).
- **Mobile**: Expo-shell отображает net worth, списки счетов и транзакций, подключен к тому же API.
- **API**: NestJS 11 обслуживает мок-данные (Mercado Pago, T-Банк), есть health endpoint и агрегаты для дашборда.
- **Shared / Infra**: пакет типов `@unifi/types`, Docker Compose c Postgres/Redis, но пока без реальной БД/авторизации.

## Roadmap

1. **Данные**: перейти на PostgreSQL + Prisma, подключить реальные коннекторы Mercado Pago/T-Банк, добавить миграции и сидеры.
2. **Auth & Security**: внедрить Auth0/Firebase/Clerk, сессии, роли, аудит, rate limiting.
3. **Transactions UX**: форма добавления/редактирования, правила, теги, bulk actions, улучшенный drawer, пагинация/инфинит‑скролл.
4. **Accounts**: linking flow, скрытие/переименование, дополнительные метрики (лимиты, прогресс), управление net worth.
5. **Budgets & Analytics**: цели/конверты, сравнение периодов, расширенные графики, экспорт CSV, уведомления.
6. **Mobile parity**: фильтры, drawer, графики (react-native-svg), тема, deep links.
7. **Deployment & Ops**: CI/CD, staging/prod, мониторинг (Sentry/metrics), IaC.
8. **Polish & Docs**: финальный дизайн, доступность, README/TODO актуализация.
