# Storybook Config

`@l1ha4/storybook-config` — общая настройка Storybook для проектов на React и Vite. В пакете есть пресет с Docs и Themes, тема интерфейса Storybook и отдельный переключатель темы примеров в Canvas и Docs. [Пакет в npm](https://www.npmjs.com/package/@l1ha4/storybook-config)

## Установка

Из корня React + Vite проекта выполните:

```sh
pnpm add -D @l1ha4/storybook-config
```

| Зависимость | Совместимая версия |
| --- | --- |
| Node.js | `>=22.12.0` |
| React и React DOM | `^19.0.0` |
| Vite | `^8.0.0` |
| Storybook, `@storybook/react-vite`, `@storybook/addon-docs` | `10.6.8` |

### Новый Storybook

```sh
pnpm exec storybook-config init
pnpm storybook
```

`init` создаёт `.storybook/main.ts`, добавляет недостающие зависимости Storybook и скрипты `storybook` и `build-storybook`. Уже объявленные версии и команды сохраняются. Если в проекте есть собственная конфигурация Storybook, `init` покажет, как подключить пресет вручную.

Истории размещайте в `src/**/*.stories.{js,jsx,mjs,ts,tsx}`, а страницы MDX — в `src/**/*.mdx`. Для автоматической страницы Docs добавьте `tags: ['autodocs']` в метаданные компонента.

### Существующий Storybook

Добавьте `@l1ha4/storybook-config/auto/preset` в массив `addons` в `.storybook/main.ts`. Если там уже зарегистрированы Docs и Themes, замените эти две записи на пресет. Сохраните остальные аддоны, `stories` и `viteFinal`.

```ts
addons: ['@l1ha4/storybook-config/auto/preset']
```

Пресет подключает общий менеджер, настройки превью, стили загрузочных экранов и отключает встроенный контрол Backgrounds. `@storybook/addon-themes` поставляется с пакетом. `storybook`, `@storybook/react-vite` и `@storybook/addon-docs` оставьте в зависимостях проекта.

Локальные стили можно подключить из `.storybook/preview.ts` или `.storybook/preview.tsx`:

```ts
import './preview.css'
```

### Проверка TypeScript

Если проект проверяет типы, добавьте `vite/client` в `compilerOptions.types` и явно включите файлы конфигурации Storybook в `include`:

```json
{
  "compilerOptions": {
    "types": ["vite/client"]
  },
  "include": ["src", ".storybook/*.ts", ".storybook/*.tsx"]
}
```

`vite/client` добавляет объявления типов для CSS-импортов в превью. Шаблоны в `include` включают файлы `.storybook` с расширениями `.ts` и `.tsx` в проверку типов.

Сохраните существующие записи в `types` и `include` и добавьте только недостающие. Если `types` уже задан в конфиге, подключённом через `extends`, сохраните и унаследованные записи. Если `tsconfig.json` содержит ссылки через `references`, внесите настройки в конфиг, который будет проверять файлы Storybook.

### Переход с ручного подключения

Если проект использует `@l1ha4/storybook-config/preset` и ручные импорты, внесите изменения вместе:

1. Замените `@l1ha4/storybook-config/preset` на `@l1ha4/storybook-config/auto/preset` в `addons`.
2. Уберите импорт `@l1ha4/storybook-config/manager` из локального менеджера.
3. Уберите импорт `@l1ha4/storybook-config/preview` и распространение `sharedPreview`, его декораторов и параметров. Сохраните локальный CSS, собственные декораторы и параметры, включая `docs.page`.

Storybook объединяет декораторы пресета и локального превью. При ручном импорте поверх автоматического пресета общий декоратор выполнится дважды.

## Темы

Переключатель с солнцем и луной меняет тему интерфейса Storybook и Docs и сохраняет выбор в `localStorage`. Кнопка **Theme** управляет цветами примеров отдельно. Начальная тема в обоих случаях тёмная.

Пакет выставляет `data-preview-theme` на `<html>` внутри iframe. Подключите свои цвета в `.storybook/preview.css`:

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

Задавайте `color-scheme` у примеров на этих элементах. На корневом `<html>` он следует теме интерфейса и определяет оформление прокрутки Docs. Для собственной структуры страницы Docs задайте `parameters.docs.page` в проекте.

## Разработка пакета

В корне репозитория установите зависимости и соберите архив:

```sh
pnpm install --frozen-lockfile
pnpm pack
```

`pnpm pack` соберёт TypeScript через `prepack`. Установите получившийся `.tgz` в проект-потребитель командой `pnpm add -D <путь-к-архиву.tgz>`. Проверьте запуск, статическую сборку, Canvas, Docs и оба переключателя темы. Для проверки существующего Storybook можно использовать `css-reset`.

Если pnpm 12 при установке сообщает `ERR_PNPM_IGNORED_BUILDS` для esbuild, задайте политику в `pnpm-workspace.yaml` проекта и повторите установку. На Windows с pnpm 12.4.1 запуск и сборка были проверены с `allowBuilds: { esbuild: false }`.

## Выпуск в npm

1. Поднимите `version` в `package.json` и перенесите готовые изменения в `main`.
2. Обновите локальную `main`. Проверьте, что версия в коммите совпадает с будущим тегом.
3. Поставьте тег на этот коммит и отправьте его в GitHub. Например, для версии `0.1.2`:

   ```powershell
   git switch main
   git pull --ff-only origin main
   (git show HEAD:package.json | ConvertFrom-Json).version
   git tag v0.1.2
   git push origin v0.1.2
   ```

4. Проверьте результат во вкладке [Actions](https://github.com/l1ha4/storybook-config/actions/workflows/release.yml). После публикации выполните `npm view '@l1ha4/storybook-config@0.1.2' version`. npm может несколько минут обрабатывать принятый пакет.

Workflow `.github/workflows/release.yml` собирает архив и отправляет его в npm через Trusted Publishing. В настройках пакета укажите `l1ha4` как владельца, `storybook-config` как репозиторий и `release.yml` как имя workflow. Включите `npm publish`, а поле Environment оставьте пустым. [Документация npm](https://docs.npmjs.com/trusted-publishers/)

## Документация Storybook

- [Пресеты](https://storybook.js.org/docs/addons/writing-presets)
- [Оформление интерфейса Storybook](https://storybook.js.org/docs/configure/user-interface/theming)
- [Темы примеров](https://storybook.js.org/docs/essentials/themes)
