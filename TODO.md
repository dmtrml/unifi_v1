# TODO / Roadmap Tracker

## In progress
- [ ] Перевод транзакционных фильтров/форм в полноценный workflow (overlay + CRUD) — UI готов, осталось подключить сохранение.

## Backlog
- [ ] **Data layer**: PostgreSQL + Prisma, реальные коннекторы Mercado Pago/T-Банк, миграции/сидеры.
- [ ] **Auth & Security**: Auth0/Firebase/Clerk, роли/семейные профили, аудит и rate limiting.
- [ ] **Transactions UX**: форма добавления/редактирования, правила и теги, bulk actions, улучшенный drawer (категории, заметки, вложения), пагинация/инфинит‑скролл.
- [ ] **Accounts**: linking flow, скрытие/переименование, метрики (лимиты, прогресс), управление попаданием в net worth.
- [ ] **Budgets & Analytics**: цели/конверты, сравнение периодов, расширенные графики, экспорт CSV, уведомления.
- [ ] **Mobile parity**: фильтры, drawer, графики (react-native-svg), тема, deep links.
- [ ] **Deployment & Ops**: CI/CD, staging/prod, мониторинг (Sentry/metrics), инфраструктура как код.
- [ ] **Design & A11y**: темные/светлые темы, анимации, доступность, финальные правки документации.

## Done
- [x] Базовый монорепо: Next.js web, Expo mobile, NestJS API, общий пакет типов.
- [x] Дашборд счетов с grouped/table view и карточкой деталей.
- [x] Страница транзакций с фильтром-оверлеем, summary и drawer деталей.
