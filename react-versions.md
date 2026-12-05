<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [React 16.8–16.14](#react-1681614)
- [React 17](#react-17)
- [React 18](#react-18)
- [React 19](#react-19)
- [Патчи React 19 для серверных пакетов](#патчи-react-19-для-серверных-пакетов)

<!-- END contents -->

# Версии React

Хронология стабильных релизов `react` и `react-dom` начинается с React 16.8, в котором появились хуки. Для каждой версии указана дата публикации пакета `react` в npm (UTC) и основные изменения относительно предыдущей версии её ветки. Срез на 5 декабря 2026 года. [Реестр npm](https://registry.npmjs.org/react) · [Релизы React](https://github.com/react/react/releases)

## React 16.8–16.14

| Версия | Дата | Что изменилось |
| --- | --- | --- |
| [16.8.0](https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html) | 06.02.2019 | Появились хуки. Функциональные компоненты получили собственное состояние через `useState` и `useReducer`, эффекты через `useEffect`, доступ к контексту через `useContext` и возможность переиспользовать логику через пользовательские хуки. Для тестов добавили `act()`. |
| [16.8.1](https://github.com/react/react/releases/tag/v16.8.1) | 06.02.2019 | Исправили падение React DOM и Test Renderer при подключении к более старому React и падение Test Utils в Node.js. |
| [16.8.2](https://github.com/react/react/releases/tag/v16.8.2) | 14.02.2019 | Исправили вызовы `ReactDOM.render` из `useEffect`, удаление пустых порталов и `useImperativeHandle` без массива зависимостей. |
| [16.8.3](https://github.com/react/react/releases/tag/v16.8.3) | 21.02.2019 | Исправили поля ввода в UMD-сборках, потерю обновлений во время рендера и очистку контекста при прерывании серверного потока. Вместе с релизом в ESLint-плагине для хуков появилось правило `exhaustive-deps`. |
| [16.8.4](https://github.com/react/react/releases/tag/v16.8.4) | 05.03.2019 | Исправили ошибку при инспектировании компонентов с `useContext` в React DevTools. |
| [16.8.5](https://github.com/react/react/releases/tag/v16.8.5) | 22.03.2019 | Исправили автоматический выбор первой опции в `<select size>` и поддержку `memo` и хуков внутри `forwardRef` в shallow renderer. Улучшили предупреждения о хуках. |
| [16.8.6](https://github.com/react/react/releases/tag/v16.8.6) | 28.03.2019 | Исправили ошибочный пропуск обновления в `useReducer`. Добавили предупреждения о неверном значении `contextType`. |
| [16.9.0](https://legacy.reactjs.org/blog/2019/08/08/react-v16.9.0.html) | 08.08.2019 | Добавили `<Profiler>` для измерения рендеров и асинхронный `act()` для тестов. React начал предупреждать о старых именах методов жизненного цикла классов, у которых есть варианты с префиксом `UNSAFE_`. |
| [16.10.0](https://github.com/react/react/releases/tag/v16.10.0) | 27.09.2019 | Исправили пропущенную мемоизацию обновления хука и случаи ошибочной гидратации во время обновления. При размонтировании React стал освобождать больше памяти. |
| [16.10.1](https://github.com/react/react/releases/tag/v16.10.1) | 28.09.2019 | Исправили регрессию гидратации `Suspense`, затрагивавшую приложения на Next.js. |
| [16.10.2](https://github.com/react/react/releases/tag/v16.10.2) | 03.10.2019 | Восстановили порядок аргументов во внутренней обработке событий, чтобы исправить регрессию в React Native Web. |
| [16.11.0](https://github.com/react/react/releases/tag/v16.11.0) | 22.10.2019 | Исправили двойной вызов `mouseenter` во вложенных корнях. Экспериментальные API создания корня убрали из стабильной сборки. |
| [16.12.0](https://github.com/react/react/releases/tag/v16.12.0) | 14.11.2019 | Исправили пропуски `useEffect` в приложениях с несколькими корнями. Пакет `react-is` стал корректно классифицировать типы `lazy` и `memo`. |
| [16.13.0](https://legacy.reactjs.org/blog/2020/02/26/react-v16.13.0.html) | 26.02.2020 | React начал предупреждать об обновлении одного компонента во время рендера другого и о конфликтующих изменениях в `style`. `React.createFactory()` объявили устаревшим. |
| [16.13.1](https://github.com/react/react/releases/tag/v16.13.1) | 19.03.2020 | Исправили пропуск очистки эффектов в старом режиме `Suspense` и убрали часть ложных предупреждений об обновлении другого компонента из методов жизненного цикла класса. |
| [16.14.0](https://github.com/react/react/releases/tag/v16.14.0) | 14.10.2020 | Добавили поддержку нового JSX-трансформа. При включении в сборщике он автоматически импортирует JSX runtime, поэтому для одного лишь JSX больше не нужен `import React`. |

Подробнее о [хуках](react-hooks.md) и [классовых компонентах](react-components-classes.md).

## React 17

| Версия | Дата | Что изменилось |
| --- | --- | --- |
| [17.0.0](https://legacy.reactjs.org/blog/2020/10/20/react-v17.html) | 20.10.2020 | Подготовил приложения к поэтапному обновлению. React DOM перенёс делегирование событий с `document` на контейнер каждого корня, убрал переиспользование объектов событий и перестал имитировать всплытие `onScroll`. Очистка `useEffect` при размонтировании стала асинхронной. |
| [17.0.1](https://github.com/react/react/releases/tag/v17.0.1) | 22.10.2020 | Исправили падение React DOM в Internet Explorer 11. |
| [17.0.2](https://github.com/react/react/releases/tag/v17.0.2) | 22.03.2021 | Убрали неиспользуемую зависимость, которая вызывала предупреждение браузера об изоляции для `SharedArrayBuffer`. |

## React 18

| Версия | Дата | Что изменилось |
| --- | --- | --- |
| [18.0.0](https://react.dev/blog/2022/03/29/react-v18) | 29.03.2022 | Добавили `createRoot` и `hydrateRoot`. С новым корнем React автоматически группирует обновления в промисах и таймерах. `startTransition`, `useTransition` и `useDeferredValue` позволяют отложить менее срочный рендер. Добавили `useId`, `useSyncExternalStore`, `useInsertionEffect` и потоковый SSR с `Suspense`. В режиме разработки `StrictMode` стал повторно запускать эффекты при первом монтировании. |
| [18.1.0](https://github.com/react/react/releases/tag/v18.1.0) | 26.04.2022 | Исправили проигнорированные обновления в transition, зацикливание `useDeferredValue` с немемоизированным значением и работу `suppressHydrationWarning` в production. Ускорили `renderToPipeableStream`. |
| [18.2.0](https://github.com/react/react/releases/tag/v18.2.0) | 14.06.2022 | Исправили ошибки гидратации, в том числе ложные ошибки с `Suspense`. В `onRecoverableError` начали передавать стек компонентов, а HTML-поток стало можно прервать с указанием причины. |
| [18.3.0](https://github.com/react/react/releases/tag/v18.3.0) | 25.04.2024 | Подготовили переход на 19. Добавили предупреждения о `findDOMNode`, строковых refs, старом контексте, `defaultProps` у функциональных компонентов и других устаревающих API. |
| [18.3.1](https://github.com/react/react/releases/tag/v18.3.1) | 26.04.2024 | Экспортировали тестовый `act` из пакета `react`. |

## React 19

| Версия | Дата | Что изменилось |
| --- | --- | --- |
| [19.0.0](https://react.dev/blog/2024/12/05/react-19) | 05.12.2024 | Появились асинхронные Actions, функции в `<form action>`, `useActionState`, `useFormStatus` и `useOptimistic`. API `use` читает промисы и контекст в рендере. Функциональные компоненты могут принимать `ref` как проп, а сам объект контекста можно рендерить как провайдер. Стабилизировали Server Components и Server Actions для совместимых фреймворков. Удалили старые `ReactDOM.render` и `ReactDOM.hydrate`. |
| [19.1.0](https://github.com/react/react/releases/tag/v19.1.0) | 28.03.2025 | Добавили `captureOwnerStack()` для отладки цепочки компонентов, создавших элемент. Улучшили планирование гидратации и работу `Suspense`. Изменили формат `useId`, чтобы результат можно было использовать в CSS-селекторе без экранирования двоеточий. |
| [19.1.1](https://github.com/react/react/releases/tag/v19.1.1) | 28.07.2025 | Исправили построение Owner Stack с учётом правил `Function.name` в ES2015. |
| [19.2.0](https://react.dev/blog/2025/10/01/react-19-2) | 01.10.2025 | `<Activity>` скрывает поддерево с сохранением состояния, а `useEffectEvent` позволяет вынести из эффекта логику, которая читает свежие props и state без повторного запуска эффекта при их изменении. Добавили React Performance Tracks, `cacheSignal` для Server Components и частичный пререндеринг с последующим продолжением. |
| [19.3.0](https://react.dev/blog/2026/09/09/react-19-3) | 09.09.2026 | Стабилизировали `<ViewTransition>` для анимации изменений UI и refs для явного `<Fragment>`. В React DOM появились `browser()` для рендера поддерева только в браузере и поддержка Trusted Types. Server Components получили возможность напрямую рендерить провайдер контекста, импортированный из клиентского модуля. |

Примеры использования новых API есть в конспекте [React 18 и 19](react-modern.md).

## Патчи React 19 для серверных пакетов

Одинаковые изменения команда React публиковала одновременно в нескольких ветках. В каждой строке указаны все версии, которые получили это изменение.

| Версии | Дата | Что изменилось |
| --- | --- | --- |
| [19.0.1](https://github.com/react/react/releases/tag/v19.0.1), [19.1.2](https://github.com/react/react/releases/tag/v19.1.2), [19.2.1](https://github.com/react/react/releases/tag/v19.2.1) | 03.12.2025 | Устранили критическую уязвимость удалённого выполнения кода в пакетах React Server Components. |
| [19.0.2](https://github.com/react/react/releases/tag/v19.0.2), [19.1.3](https://github.com/react/react/releases/tag/v19.1.3), [19.2.2](https://github.com/react/react/releases/tag/v19.2.2) | 11.12.2025 | Выпустили первые исправления для уязвимостей отказа в обслуживании и раскрытия исходного кода Server Functions. В ветках 19.1 и 19.2 также вынесли webpack-вариант `*.unbundled` в отдельный внутренний пакет. |
| [19.0.3](https://github.com/react/react/releases/tag/v19.0.3), [19.1.4](https://github.com/react/react/releases/tag/v19.1.4), [19.2.3](https://github.com/react/react/releases/tag/v19.2.3) | 11.12.2025 | Добавили защиту от ещё одного случая зацикливания в Server Functions. |
| [19.0.4](https://github.com/react/react/releases/tag/v19.0.4), [19.1.5](https://github.com/react/react/releases/tag/v19.1.5), [19.2.4](https://github.com/react/react/releases/tag/v19.2.4) | 26.01.2026 | Закрыли дополнительные сценарии отказа в обслуживании и усилили защиту Server Actions и Server Components. |
| [19.0.5](https://github.com/react/react/releases/tag/v19.0.5), [19.1.6](https://github.com/react/react/releases/tag/v19.1.6), [19.2.5](https://github.com/react/react/releases/tag/v19.2.5) | 08.04.2026 | Добавили проверки для дополнительных случаев циклических ссылок. |
| [19.0.6](https://github.com/react/react/releases/tag/v19.0.6), [19.1.7](https://github.com/react/react/releases/tag/v19.1.7), [19.2.6](https://github.com/react/react/releases/tag/v19.2.6) | 06.05.2026 | Усилили проверку типов и улучшили производительность серверных пакетов. |
| [19.0.7](https://github.com/react/react/releases/tag/v19.0.7), [19.1.8](https://github.com/react/react/releases/tag/v19.1.8), [19.2.7](https://github.com/react/react/releases/tag/v19.2.7) | 01.06.2026 | Исправили потерю полей `FormData` в Server Actions, появившуюся в предыдущем патче каждой ветки. |
| [19.0.8](https://github.com/react/react/releases/tag/v19.0.8), [19.1.9](https://github.com/react/react/releases/tag/v19.1.9), [19.2.8](https://github.com/react/react/releases/tag/v19.2.8) | 21.07.2026 | Ускорили декодирование данных React Server Components. |
| [19.0.9](https://github.com/react/react/releases/tag/v19.0.9), [19.1.10](https://github.com/react/react/releases/tag/v19.1.10), [19.2.9](https://github.com/react/react/releases/tag/v19.2.9), [19.3.1](https://github.com/react/react/releases/tag/v19.3.1) | 14.10.2026 | Улучшили транспортный протокол React Server Components. |
