# TourFlow — фронтенд турфирмы

**Демо:** https://shinilornekora.github.io/tourflow-front/ (бэкенд эмулируется в браузере, входы: `anna@example.com`, `max@example.com`, `root@example.com`, пароль `password1`)

SPA для бронирования отелей с тремя ролями: **клиент**, **менеджер отеля** и **администратор**.
Бэкенд — микросервисы [tourflow](https://github.com/shinilornekora/tourflow); фронт ходит только в его `gateway` по `/api`. Контракт API описан в [`docs/API.md`](https://github.com/shinilornekora/tourflow/blob/main/docs/API.md) бэкенда.

**Стек:** TypeScript (strict) · React 18 · Redux Toolkit + RTK Query · React Hook Form · React Router · Webpack 5 · ESLint · Vitest · Testing Library · MSW. Стиль — неоморфизм (чистый CSS, без UI-библиотек), есть тёмная тема по системной настройке.

## Возможности по ролям

| Роль           | Что доступно                                                                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Гость          | Каталог отелей с фильтрами, карточка отеля, проверка свободных номеров на даты, вход и регистрация                                                                                          |
| Клиент         | Бронирование номера (с ключом идемпотентности), личный кабинет: сводка, «Мои заказы» с вкладками «Предстоящие» и «История», отмена брони до дня заезда, уведомления, профиль и смена пароля |
| Менеджер отеля | Только свои отели: редактирование данных, типы номеров (добавить, изменить, в архив), брони гостей со сводкой и фильтрами, отмена с обязательной причиной, журнал действий                  |
| Администратор  | Всё, что менеджер, по всем отелям, плюс **добавление новых отелей**, включение и отключение отелей, назначение и снятие менеджеров, смена ролей пользователей                               |

## Запуск всей системы одной командой (Docker, macOS / Windows / Linux)

Фронтенд и бэкенд поднимаются вместе из репозитория бэкенда [tourflow](https://github.com/shinilornekora/tourflow): его `docker-compose.yml` сам соберёт этот фронтенд прямо из GitHub.

```bash
git clone https://github.com/shinilornekora/tourflow.git
cd tourflow
docker compose up --build
```

Откройте http://localhost:3000. Подробности и демо-входы — в README бэкенда.

Только фронтенд в Docker (бэкенд уже запущен на этой машине, gateway на :8080):

```bash
docker build -t tourflow-front .
docker run --rm -p 3000:80 -e API_UPSTREAM=http://host.docker.internal:8080 tourflow-front
```

`Dockerfile` двухэтапный: webpack собирает прод-бандл (без демо-кода MSW), nginx раздаёт его и проксирует `/api` в gateway (`nginx/default.conf.template`, адрес задаёт переменная `API_UPSTREAM`). Базовые образы мультиархитектурные: собирается и на Apple Silicon, и на Intel.

## На экзамене: три терминала

```bash
npm install            # один раз
npm run typecheck      # терминал 1: tsc --noEmit — должно быть 0 ошибок
npm run lint           # терминал 2: eslint . --max-warnings=0 — 0 ошибок и 0 предупреждений
npm run dev:mock       # терминал 3: приложение на http://localhost:3000 без бэкенда
```

`npm run dev:mock` поднимает webpack-dev-server, а бэкенд эмулирует MSW прямо в браузере (входы `anna@example.com` — клиент, `max@example.com` — менеджер, `root@example.com` — админ, пароль `password1`). С настоящим бэкендом — `npm start` (gateway на :8080). Наблюдать за типами в фоне: `npm run typecheck:watch`. Скрипты работают и в Windows (переменные окружения задаёт `cross-env`).

## Запуск для разработки

Сборщик — **webpack** (`webpack/`: common, dev, prod).

```bash
npm start              # webpack-dev-server на :3000, HMR, /api → gateway (GATEWAY_URL, по умолчанию :8080)
npm run dev:mock       # то же без бэкенда: фейковый gateway на MSW в браузере (алиас — start:mock)
npm run build          # продакшен-сборка webpack в dist/
npm run build:analyze  # то же + webpack-bundle-analyzer
npm run build:pages    # демо-сборка для GitHub Pages (MOCK=1, PUBLIC_PATH=/tourflow-front/)
```

**Проверки:** `npm run typecheck` (tsc), `npm run lint` (ESLint), `npm run format:check` (Prettier), `npm run check` — всё сразу. Перед коммитом husky запускает lint-staged (eslint --fix + prettier на изменённых файлах) и проверку типов.

**Что гарантирует ESLint** (`eslint.config.mjs`): нет `any` (`@typescript-eslint/no-explicit-any`), нет `@ts-ignore` / `@ts-expect-error` (`ban-ts-comment`), нет классов и `this` (`no-restricted-syntax`, `react/prefer-stateless-function`), комментарии `eslint-disable` не действуют (`linterOptions.noInlineConfig`), правила хуков React и границы слоёв FSD (`eslint-plugin-boundaries`). TypeScript — `strict` плюс `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`.

**Оптимизация прод-сборки webpack:** `mode: production` (минификация terser и tree shaking), `contenthash` в именах файлов, `splitChunks` с vendor-чанками React и Redux, `runtimeChunk`, ленивые страницы через `React.lazy` с именованными чанками, извлечение и минификация CSS, `hidden-source-map`. Демо-код (MSW) вырезается из обычной сборки через `DefinePlugin` (`process.env.MOCK`). SVG до 4 КБ встраиваются как data URL.

## Состояние и работа с API

- **RTK Query** — весь обмен с бэкендом. Один `baseApi` (`shared/api/baseApi.ts`), эндпоинты добавляются через `injectEndpoints` по слоям: чтение — в `entities/*/api`, команды — в `features/*/api`. Кэш обновляется по тегам (`providesTags` / `invalidatesTags`): после брони сами перечитываются остатки номеров, брони и сводка; после изменения отеля ответ сервера сразу кладётся в кэш карточки (`updateQueryData`).
- **Redux Toolkit** — слайсы `auth` (access-токен в памяти), `session` (статус и пользователь, нужны гардам маршрутов) и `reservations` (ответы команд для модели чтения). Стор собирается в `app/store`.
- **React Hook Form** — все формы: вход, регистрация, профиль, смена пароля, отель, тип номера, даты поездки, фильтры каталога, поиск пользователей, фильтр броней, назначение менеджера, отмена брони. Правила валидации — в `shared/lib/validation.ts`: email обязан содержать `@` и домен, нельзя выбрать прошедшую дату заезда, выезд минимум через ночь, гостей 1–10, пароль от 8 символов, телефон и ссылка на фото в правильном формате, поля не из одних пробелов. Ошибки полей с сервера (занятый email, неверный пароль) переносятся в форму через `setError`.

## Тесты

```bash
npm test                    # все тесты
npm run test:unit           # юнит: слайсы, baseQuery, валидация, формы, UI-кит
npm run test:integration    # интеграционные: всё приложение против фейкового gateway
npm run coverage
```

Vitest здесь только тест-раннер; приложение собирает webpack.

- **Юнит-тесты** (`*.test.ts(x)` рядом с кодом): `baseQuery` (Bearer-токен, один общий `/auth/refresh` на параллельные 401, разбор ошибок), восстановление сессии, слайс броней, правила валидации, формы на react-hook-form (вчерашняя дата, почта без `@`, повтор брони с тем же `Idempotency-Key`), каталог с фильтрами и пагинацией.
- **Интеграционные тесты** (`src/test/integration/*.int.test.tsx`) рендерят приложение целиком (роутер + Redux + RTK Query + UI) и проходят сценарии каждой роли. Сеть подменяет MSW: `src/test/gateway.ts` — in-memory gateway с теми же контрактами, что у бэкенда.

## Соответствие требованиям курсовой

| Требование                                                                  | Где                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Роли и разный интерфейс                                                     | Меню и кнопки зависят от роли (`widgets/sidebar`), гарды маршрутов `RequireAuth`, `RequireRole`, `GuestOnly` (`app/router/guards.tsx`)                                                                                         |
| Клиент не видит занятые номера, админ не бронирует, отмена только до заезда | `widgets/room-offers` (`visibleOffers`, кнопка брони только у клиента), `entities/reservation/lib/rules.ts` (`canCustomerCancel`)                                                                                              |
| Создание, получение, изменение, удаление                                    | Отели и типы номеров (создать, изменить, отключить или в архив), назначение и снятие менеджеров, брони (создать, отменить)                                                                                                     |
| Фильтры, сортировка, пагинация                                              | Каталог отелей: поиск, город, звёзды, сортировка, страницы; фильтры броней у менеджера                                                                                                                                         |
| Страницы                                                                    | Регистрация, вход, 404 и страница ошибки роутера, личный кабинет, список отелей, страница отеля, создание и редактирование отеля (админ), «Мои заказы» (корзина клиента), плюс брони отелей, журнал, уведомления, пользователи |
| Маршрутизация                                                               | `createBrowserRouter` + `RouterProvider`, `errorElement`, вложенные маршруты с `Outlet`, `RoutePath`, ленивые страницы (`app/router/`)                                                                                         |
| React 18, функциональные компоненты и хуки (классов и `this` нет)           | ESLint-правило `no-restricted-syntax` запрещает классы и `this`                                                                                                                                                                |
| Strict TypeScript, нет `any`, `ts-ignore`, `eslint-disable`                 | `tsconfig.json` (`strict`), `eslint.config.mjs` (`no-explicit-any`, `ban-ts-comment`, `noInlineConfig`)                                                                                                                        |
| Сборщик webpack                                                             | `webpack/` (common, dev, prod)                                                                                                                                                                                                 |
| API через RTK Query                                                         | `shared/api` (`baseApi`, `baseQuery` с refresh), `entities/*/api`, `features/*/api`                                                                                                                                            |
| Формы на React Hook Form с валидацией                                       | все `features/*/ui/*Form.tsx`, правила в `shared/lib/validation.ts`                                                                                                                                                            |
| Архитектура FSD, код разбит по файлам                                       | см. «Структура» ниже; границы слоёв проверяет ESLint                                                                                                                                                                           |
| ESLint + Prettier + husky                                                   | см. `package.json`, `eslint.config.mjs`, `.husky/`                                                                                                                                                                             |

## Структура (Feature-Sliced)

```
src/
  app/        store (Redux + RTK Query), router (маршруты, гарды ролей), providers, layout, стили-неоморфизм
  pages/      тонкие страницы: собирают виджеты и фичи под маршрут
  widgets/    самостоятельные блоки: sidebar, hotel-catalog, room-offers, bookings-summary,
              my-reservations, hotel-reservations, hotel-editor, users-table, audit-log
  features/   действия пользователя: auth-login/register/logout, profile-edit,
              profile-change-password, hotel-filter, booking-check-availability,
              booking-create, booking-cancel, booking-cancel-by-staff, hotel-edit,
              hotel-toggle-status, hotel-assign-manager, room-type-edit, room-type-archive,
              user-change-role, notifications-mark-read
  entities/   session, user, hotel, reservation, notification: api (чтение), model (слайсы), ui, lib
  shared/     api (baseApi, baseQuery, ошибки, типы), lib (форматы, валидация, хуки стора), config, ui-кит
  test/       MSW-gateway, фикстуры, интеграционные тесты
```

Слой может импортировать только нижние слои, а слайс открывает наружу только свой `index.ts`. Внутри слоя слайсы друг друга не импортируют (исключение: сущности читают `entities/session`). Правила проверяет `eslint-plugin-boundaries` в `eslint.config.mjs`, так что нарушение ломает `npm run lint` и pre-commit.

## Модель чтения броней

Списки, карточки и сводки броней отдаёт `booking-query`, который узнаёт о брони из Kafka с задержкой. Поэтому ответ команды (бронь, отмена) — источник правды: он сохраняется в слайс `entities/reservation/model/committedSlice.ts` и сливается со списком из модели чтения по `version`. Новая бронь видна в кабинете сразу, а отменённая не «воскресает» из устаревшего списка. Интеграционные тесты проверяют это с включённым `db.projectionLag`.

Списки бэкенд отдаёт максимум по 50 записей на страницу, `fetchAllPages` (`shared/api/pagination.ts`) собирает их постранично внутри `queryFn`.

## Безопасность сессии

Access-токен хранится только в памяти (Redux-слайс `auth`), refresh-токен — в HttpOnly-cookie бэкенда. При 401 `baseQuery` один раз вызывает `/auth/refresh` (общий промис на все параллельные запросы) и повторяет запрос; после перезагрузки страницы сессия восстанавливается тем же refresh.

## Демо на GitHub Pages

На каждый пуш в `main` workflow `.github/workflows/pages.yml` собирает демо webpack-ом (`npm run build:pages`, `MOCK=1`) и кладёт его в ветку `gh-pages`. В демо работает тот же фейковый gateway, что и в интеграционных тестах; данные лежат в `localStorage` браузера и сбрасываются кнопкой «Сбросить данные». Глубокие ссылки работают через `404.html` (копия `index.html`).
