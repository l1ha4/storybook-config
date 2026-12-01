# @l1ha4/storybook-config

Общая конфигурация Storybook для React + Vite. Переключатель с солнцем и луной меняет тему менеджера и Docs и сохраняет выбор в `localStorage`. Кнопка **Theme** независимо меняет оформление примеров в Canvas и Docs через атрибут `data-preview-theme` на `<html>` внутри iframe. Обе темы по умолчанию тёмные.

## Новый проект React + Vite

Пакет рассчитан на Node.js от 22.12.0, React и React DOM 19, Vite 8 и Storybook 10.6.8. Из корня приложения выполните следующие команды. Для текущей локальной версии подставьте путь к архиву из `pnpm pack` вместо имени пакета в первой команде.

```sh
pnpm add -D @l1ha4/storybook-config
pnpm exec storybook-config init
pnpm storybook
```

Команда `init` создаёт `.storybook/main.ts` и добавляет недостающие прямые dev-зависимости версии 10.6.8. Пакет `storybook` предоставляет CLI, `@storybook/react-vite` — фреймворк, а `@storybook/addon-docs` нужен для разрешения блоков Docs и оптимизации зависимостей Vite. Themes 10.6.8 поставляется с пресетом.

Инициализатор добавляет скрипты `storybook` (порт 6006) и `build-storybook` для статической сборки. Он сохраняет уже объявленные версии и команды. Повторный запуск с созданным конфигом пропускает готовые файлы. При обнаружении пользовательской конфигурации команда выводит шаг для ручного подключения.

Поместите истории в `src/**/*.stories.{js,jsx,mjs,ts,tsx}`, а страницы MDX — в `src/**/*.mdx`. Для генерации страницы Docs из CSF добавьте `tags: ['autodocs']` в метаданные компонента.

Если pnpm 12 при установке сообщает `ERR_PNPM_IGNORED_BUILDS` для esbuild, задайте политику проекта и повторите установку. На Windows с pnpm 12.4.1 запуск и сборка прошли с `allowBuilds: { esbuild: false }` в `pnpm-workspace.yaml`.

## Существующий Storybook

В `.storybook/main.ts` добавьте одну запись в `addons`. Сохраните остальные аддоны, свои `stories`, `viteFinal` и алиасы. Если Docs и Themes уже перечислены отдельно, замените обе записи этим пресетом.

```ts
addons: ['@l1ha4/storybook-config/auto/preset']
```

Пресет загружает общий менеджер через `managerEntries`, а декоратор темы примеров, контейнер Docs и параметры превью — через `previewAnnotations`. Он также подключает стили загрузочных экранов и отключает встроенный контрол Backgrounds. Если в проекте нужен только локальный CSS, достаточно одной строки в `.storybook/preview.ts`.

```ts
import './preview.css'
```

### Переход с ручных импортов

Старая схема с `@l1ha4/storybook-config/preset` и ручными импортами `/manager` и `/preview` поддерживается. Чтобы перейти на автоматическое подключение, внесите три изменения вместе.

1. Замените `@l1ha4/storybook-config/preset` на `@l1ha4/storybook-config/auto/preset` в `addons`.
2. Уберите импорт `@l1ha4/storybook-config/manager` из локального менеджера.
3. Уберите импорт `@l1ha4/storybook-config/preview` и распространение `sharedPreview`, его декораторов и параметров. Оставьте CSS, собственные декораторы и параметры, включая `docs.page`. Пустые файлы менеджера и превью можно удалить.

Storybook объединяет декораторы пресета и локального preview. При смешивании двух схем общий декоратор сработает дважды.

## Стили примеров

В локальном `.storybook/preview.css` задайте цвета для корня Canvas и блоков примеров в Docs. Значение `color-scheme` на этих элементах управляет оформлением примеров, а на корневом `<html>` следует теме интерфейса и определяет оформление прокрутки Docs.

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

Для своей структуры страницы Docs задайте `parameters.docs.page` в проекте. В `css-reset` за это отвечает локальный `ResetDocs`.

## Проверка локальной версии

В репозитории пакета выполните `pnpm install --frozen-lockfile` и `pnpm pack`. В проекте-потребителе установите результат через `pnpm add -D <путь-к-архиву.tgz>`.

Проверены запуск и статическая сборка чистого React + Vite проекта и копии `css-reset`. В Chromium проверены Canvas, Docs и независимое переключение обеих тем. Для `css-reset` проверены автоматический пресет и прежняя схема с ручными импортами, с локальными CSS, историями, алиасами и страницей Docs проекта.
