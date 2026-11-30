# @l1ha4/storybook-config

Общая конфигурация Storybook для React + Vite. Переключатель с солнцем и луной в правой части тулбара меняет тему сайдбара, тулбара, Docs и полосы прокрутки Docs. Он доступен в Canvas и Docs, работает с клавиатуры и сохраняет выбор в `localStorage` для текущего адреса Storybook.

Кнопка **Theme** отдельно меняет тему примеров. Пакет передаёт её через `data-preview-theme` на `<html>` внутри iframe. Проект задаёт цвета и остальные стили примеров в своём CSS. Обе темы по умолчанию тёмные.

## Совместимость

| Зависимость | Поддерживаемая версия |
| --- | --- |
| Storybook, `@storybook/react-vite`, `@storybook/addon-docs`, `@storybook/addon-themes` | `10.6.8` для всех четырёх пакетов |
| React и React DOM | `^19.0.0` |
| Vite | `^8.0.0` |
| Node.js | `>=22.12.0` |

## Подключение

Установите локальный архив и зависимости Storybook в React-проекте. Для сборки архива из этого репозитория выполните `pnpm install --frozen-lockfile` и `pnpm pack`.

```sh
pnpm add -D ./l1ha4-storybook-config-0.1.0.tgz storybook@10.6.8 @storybook/react-vite@10.6.8 @storybook/addon-docs@10.6.8 @storybook/addon-themes@10.6.8 vite@^8
```

### `.storybook/main.ts`

```ts
import type { StorybookConfig } from '@storybook/react-vite'

export default {
  framework: '@storybook/react-vite',
  stories: ['../src/stories/**/*.stories.tsx'],
  addons: ['@l1ha4/storybook-config/preset'],
  async viteFinal(config) {
    const { mergeConfig } = await import('vite')

    return mergeConfig(config, { resolve: { tsconfigPaths: true } })
  }
} satisfies StorybookConfig
```

В этом примере `viteFinal` включает алиасы из `tsconfig.json`. Замените `stories` и `viteFinal` настройками проекта. Пресет подключает Docs и Themes, добавляет стили загрузочных экранов и отключает встроенный контрол Backgrounds.

### `.storybook/manager.ts`

```ts
import '@l1ha4/storybook-config/manager'
```

Storybook 10.6.8 включает локальный `manager.ts` в сборку менеджера. Импорт применяет сохранённую тему и регистрирует переключатель в правой группе тулбара (`TOOLEXTRA`).

### `.storybook/preview.tsx`

```tsx
import sharedPreview from '@l1ha4/storybook-config/preview'
import type { Preview } from '@storybook/react-vite'
import './preview.css'

export default { ...sharedPreview } satisfies Preview
```

Storybook загружает локальный `preview.tsx` внутри iframe. Экспортируйте объект с `...sharedPreview` прямо из файла, чтобы парсер конфигурации Storybook 10.6.8 мог его прочитать. При добавлении своих декораторов сохраните `sharedPreview.decorators`, а при расширении параметров Docs сохраните `sharedPreview.parameters?.docs.container`.

Пример локального `.storybook/preview.css` с отдельными цветами для примеров в Canvas и Docs:

```css
#storybook-root:not([hidden]),
.docs-story {
  color: #c9cccf;
  color-scheme: dark;
  background-color: #111111 !important;
}

:root[data-preview-theme='light'] :is(#storybook-root:not([hidden]), .docs-story) {
  color: #171717;
  color-scheme: light;
  background-color: #f7f8fa !important;
}
```

Задавайте `color-scheme` у примеров на этих элементах. На корневом `<html>` iframe его выставляет тема интерфейса, чтобы прокрутка Docs следовала этой теме.

Для стандартных страниц Autodocs добавьте `tags: ['autodocs']` в метаданные историй. Если проекту нужен вариант со своим порядком блоков или общим шаблоном для историй из нескольких файлов, задайте `parameters.docs.page` в проекте. В `css-reset` за это отвечает локальный `ResetDocs`.

Скрипты для `package.json` проекта:

```json
{
  "scripts": {
    "storybook": "storybook dev --host 127.0.0.1 --port 6007 --exact-port",
    "build-storybook": "storybook build"
  }
}
```

Запуск `pnpm storybook` и статическая сборка `pnpm build-storybook` используют настройки проекта.

Документация Storybook: [конфигурация менеджера и Docs](https://storybook.js.org/docs/configure/user-interface/theming), [темы примеров](https://storybook.js.org/docs/essentials/themes), [подключение пресетов](https://storybook.js.org/docs/addons/addon-migration-guide).
