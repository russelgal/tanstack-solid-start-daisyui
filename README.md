# TanStack Solid Start + daisyUI Starter

Шаблон для быстрого старта проектов на **SolidJS** с полным стеком:

- **[TanStack Start](https://tanstack.com/start)** — SSR фреймворк для SolidJS
- **[TanStack Router](https://tanstack.com/router)** — file-based типобезопасный роутинг
- **[TanStack Solid Query v5](https://tanstack.com/query)** — data fetching, кеширование, SSR интеграция
- **[Tailwind CSS v4](https://tailwindcss.com)** — utility-first стили через Vite плагин
- **[daisyUI v5](https://daisyui.com)** — семантические компоненты + 35 тем
- **[Iconify](https://icones.js.org)** — Solar и Phosphor иконки через CSS классы

## Быстрый старт

```bash
# Клонировать
git clone https://github.com/pnmrvvtl/tanstack-solid-start-daisyui.git
cd tanstack-solid-start-daisyui

# Установить зависимости
pnpm install

# Запустить dev-сервер
pnpm dev
```

Открыть http://localhost:3000

## Структура

```
src/
  styles/app.css       # Tailwind + daisyUI + Iconify конфиг
  router.tsx            # TanStack Router + Query Client
  routes/
    __root.tsx          # HTML shell, navbar, layout
    index.tsx           # Главная страница
    about.tsx           # О проекте
    demo.tsx            # Демо: Query, реактивность, иконки, темы
  components/
    DefaultCatchBoundary.tsx  # Обработка ошибок
    NotFound.tsx              # 404 страница
```

## Иконки

Используются через CSS-классы `@iconify/tailwind4`:

```html
<i class="i-solar-home-bold" />
<i class="i-ph-lightning-bold" />
```

Каталог иконок:
- [Solar](https://icones.js.org/collection/solar)
- [Phosphor](https://icones.js.org/collection/ph)

## Темы

Доступные темы daisyUI настраиваются в `src/styles/app.css`:

```css
@plugin 'daisyui' {
  themes: light, dark, nord, dracula, cyberpunk, valentine, aqua;
}
```

Переключение темы:

```html
<html data-theme="nord">
```

## SPA Mode

Для SPA-режима (без SSR) добавьте в `vite.config.ts`:

```ts
tanstackStart({
  spa: { enabled: true },
}),
```

## Скрипты

```bash
pnpm dev       # Dev-сервер (http://localhost:3000)
pnpm build     # Production сборка
pnpm preview   # Превью production сборки
pnpm start     # Запуск production сервера
```

## Лицензия

MIT
