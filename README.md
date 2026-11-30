# WorkFlow — уровень 1 (prototype)

Приложение управления заявками на **Nuxt 4** с локальными mock-данными, без реального backend.
Первый уровень: базовые страницы, список и детали заявки, компонентная структура, рассчитанная на расширение.

## Требования

- Node.js 18+ (рекомендуется 20+)
- npm или pnpm / yarn

## Быстрый старт

```bash
npm install
npm run dev        # http://localhost:3000
```

Сборка для продакшена:

```bash
npm run build
npm run preview
```

## Структура проекта

```
app/
 ├── assets/css/main.css        # дизайн-токены и базовые стили
 ├── components/
 │   ├── layout/AppGlobalModal.vue
 │   ├── request/               # RequestCard, RequestList, FilterBar, RequestTimeline, RequestComments
 │   ├── states/                # StateLoading, StateEmpty, StateError
 │   └── ui/                    # UiButton, UiBadge, UiCard, UiAvatar, UiSelect, UiInput, UiSearch, ChipFilter, UiModal, UiHeading
 ├── layouts/
 │   ├── default.vue            # sidebar + topbar, для внутренних страниц
 │   └── auth.vue               # публичный layout для входа/лендинга
 ├── pages/
 │   ├── index.vue
 │   ├── login.vue
 │   ├── dashboard.vue
 │   ├── requests/
 │   │   ├── index.vue          # список с фильтрами
 │   │   └── [id].vue           # детали: timeline, комментарии
 │   └── profile.vue
 ├── composables/
 │   ├── useRequests.ts         # состояние списка + загрузка/ошибка/фильтры
 │   ├── useKeyboardNav.ts      # стрелочная навигация, Escape-закрытие
 │   └── useAppModal.ts         # общее состояние модального окна
 ├── types/models.ts            # типы предметной области
 └── utils/
     ├── mockData.ts            # 14 mock-заявок, команда, отделы
     └── labels.ts              # метки/цвета статусов и приоритетов, форматирование дат
```

## Реализованные возможности

- Страницы `/`, `/login`, `/dashboard`, `/requests`, `/requests/:id`, `/profile`
- 14 заявок в локальных данных (`app/utils/mockData.ts`)
- Детальная страница с timeline и комментариями (добавление комментария сохраняется в состоянии)
- Фильтрация по статусу, приоритету, отделу и текстовому поиску
- Переиспользуемые UI- и бизнес-компоненты
- Состояния loading / empty / error; кнопка «Симуляция ошибки» на списке заявок
- Клавиатурная навигация: стрелки по списку заявок + Enter, Escape и фокус в модальном окне, skip-link
- Адаптивность под 360 px, 768 px и 1280 px

## Демо-сценарии

- На `/requests` кнопка «Симуляция ошибки» переводит список в error-состояние с кнопкой «Повторить».
- Фильтры можно сбросить кнопкой «Сбросить».
- Если фильтры не дают результатов — показывается empty-состояние.
- `/requests/:id` — переход по номеру заявки (REQ-1001 … REQ-1014) или id.