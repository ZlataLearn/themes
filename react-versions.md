<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [React 16.8–16.14 — хуки и JSX](#react-1681614--хуки-и-jsx)
- [React 17 — события и поэтапное обновление](#react-17--события-и-поэтапное-обновление)
- [React 18 — обновления интерфейса и эффекты](#react-18--обновления-интерфейса-и-эффекты)
- [React 19 — формы, refs и серверные компоненты](#react-19--формы-refs-и-серверные-компоненты)
- [Справочник по остальным релизам](#справочник-по-остальным-релизам)

<!-- END contents -->

# Версии React

С 16.8, когда появились хуки, React несколько раз менял привычный код приложения. По версиям ниже можно проследить, когда стало проще писать компоненты, проверять эффекты, обрабатывать формы и обновлять интерфейс. Даты указаны по публикации пакета `react` в npm (UTC). [Реестр npm](https://registry.npmjs.org/react)

## React 16.8–16.14 — хуки и JSX

- **16.8.0 · 6 февраля 2019.** Функциональный компонент получил собственное состояние через `useState` и `useReducer`. Подписки и синхронизацию с внешними системами стало можно описывать через `useEffect`, а общую логику выносить в пользовательские хуки. Например, подписку на статус сети можно вынести в `useOnlineStatus()` и вызвать в нескольких компонентах. Обновлять классовые компоненты можно было постепенно. [Анонс React 16.8](https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html) · [Конспект о хуках](react-hooks.md)
- **16.9.0 · 8 августа 2019.** `await act(async () => …)` позволил дождаться обновлений React перед проверкой в тесте. `<Profiler>` дал способ измерять стоимость рендера выбранной части дерева. Старые методы жизненного цикла классов, например `componentWillReceiveProps`, начали выдавать предупреждения. [Анонс React 16.9](https://legacy.reactjs.org/blog/2019/08/08/react-v16.9.0.html)
- **16.13.0 · 26 февраля 2020.** В режиме разработки появилось предупреждение, если компонент меняет состояние другого компонента во время рендера. Например, если ребёнок вызывает колбэк родителя прямо в теле компонента, вызов можно перенести в обработчик события, которое должно запускать обновление. [Анонс React 16.13](https://legacy.reactjs.org/blog/2020/02/26/react-v16.13.0.html)
- **16.14.0 · 14 октября 2020.** С новым JSX-трансформом сборщик сам подключает JSX runtime. После его включения `import React` нужен только там, где код обращается к самому объекту `React`. Хуки по-прежнему импортируются по имени. [Новый JSX-трансформ](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html)

## React 17 — события и поэтапное обновление

**17.0.0 · 20 октября 2020.** Стало проще обновлять большое приложение по частям. React перенёс обработку событий с `document` на контейнеры отдельных корней, поэтому разные версии React на одной странице меньше влияют друг на друга. В React DOM объект события можно читать после `await` без `event.persist()`, а `onScroll` срабатывает на элементе, который прокручивается. При обновлении стоит проверить код, где React-обработчики взаимодействуют с нативными слушателями на `document`. [Анонс React 17](https://legacy.reactjs.org/blog/2020/10/20/react-v17.html)

## React 18 — обновления интерфейса и эффекты

**18.0.0 · 29 марта 2022.** Вход в приложение поменялся с `ReactDOM.render` на `createRoot(...).render(...)`. Для страницы с уже готовым серверным HTML появился `hydrateRoot`. [Анонс React 18](https://react.dev/blog/2022/03/29/react-v18) · [Руководство по переходу](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)

- С новым корнем несколько вызовов `setState` после одного запроса или внутри таймера могут дать один рендер. Если новое значение вычисляется из предыдущего, используй функциональное обновление, например `setCount(count => count + 1)`.
- В поиске можно сразу обновить значение поля, а рендер тяжёлого списка отложить через `useDeferredValue`. Если ты управляешь самим обновлением списка, его можно пометить через `startTransition`. Ввод остаётся отзывчивым, пока React готовит результаты.
- В режиме разработки `StrictMode` начал дополнительно проверять запуск и очистку эффектов при первом монтировании. Если после проверки остаются две подписки, эффекту нужна очистка, которая отменяет подписку при размонтировании.
- При потоковом SSR сервер может отправить оболочку страницы и fallback из `Suspense`, а готовое содержимое дослать позже. `useId` помогает связать `label` и `input` с одинаковыми ID на сервере и клиенте.

**18.3.0 · 25 апреля 2024.** Появился промежуточный шаг перед переходом на 19. React предупреждает о строковых refs, `findDOMNode` и `defaultProps` в функциональных компонентах, пока код ещё можно обновлять по частям. **18.3.1 · 26 апреля 2024** добавил импорт `act` из `react` для тестов. [Руководство по переходу на React 19](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) · [Релиз 18.3.1](https://github.com/react/react/releases/tag/v18.3.1)

## React 19 — формы, refs и серверные компоненты

- **19.0.0 · 5 декабря 2024.** В `<form action={save}>` можно передать асинхронную функцию сохранения. `useActionState` даёт результат и статус действия, `useFormStatus` позволяет кнопке отследить отправку родительской формы, а `useOptimistic` — показать, например, новый комментарий до ответа сервера. Функциональный компонент может принять `ref` как обычный проп, а провайдер контекста можно записать как `<ThemeContext value={theme}>`. С совместимым фреймворком Server Components позволяют держать загрузку данных на сервере и оставлять интерактивность клиентским компонентам. При обновлении старого приложения нужно включить новый JSX-трансформ и заменить удалённые `ReactDOM.render` и `ReactDOM.hydrate`. [Анонс React 19](https://react.dev/blog/2024/12/05/react-19) · [Руководство по переходу](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)

  Компонент может прочитать результат переданного ему промиса прямо во время рендера через `use(promise)`. Например, пока данные для списка комментариев загружаются, ближайшая граница `Suspense` показывает заглушку. [Документация `use`](https://react.dev/reference/react/use)

- **19.1.0 · 28 марта 2025.** `captureOwnerStack()` помогает в режиме разработки понять, какие компоненты создали элемент. Например, если несколько экранов используют одну кнопку, такой стек помогает найти место, где её создали на конкретном экране. [Релиз 19.1.0](https://github.com/react/react/releases/tag/v19.1.0)
- **19.2.0 · 1 октября 2025.** `<Activity>` позволяет скрыть вкладку с формой, сохранив черновик. Пока вкладка скрыта, её эффекты очищаются, а при возврате запускаются снова. `useEffectEvent` позволяет взять актуальную тему для уведомления о подключении к чату без переподключения при смене темы. В DevTools браузера появились React Performance Tracks, где работу React можно сопоставить с остальной активностью страницы. [Анонс React 19.2](https://react.dev/blog/2025/10/01/react-19-2)
- **19.3.0 · 9 сентября 2026.** `<ViewTransition>` позволяет анимировать смену содержимого через браузерный View Transition API, например переход от карточки товара к деталям. `ref` на явном `<Fragment>` даёт возможность работать с группой DOM-элементов, например управлять фокусом без лишней обёртки. `use(browser())` внутри `Suspense` позволяет отложить рендер компонента, которому нужны браузерные API, до выполнения в браузере. [Анонс React 19.3](https://react.dev/blog/2026/09/09/react-19-3)

Пример формы с `useActionState` и разбор серверного рендеринга есть в конспекте [React 18 и 19](react-modern.md).

## Справочник по остальным релизам

<details>
<summary>Даты и примечания к остальным релизам</summary>

| Версия | Дата | Изменения |
| --- | --- | --- |

| [16.8.1](https://github.com/react/react/releases/tag/v16.8.1) | 06.02.2019 | Совместимость React DOM, Test Renderer и Test Utils. |
| [16.8.2](https://github.com/react/react/releases/tag/v16.8.2) | 14.02.2019 | Исправления эффектов, refs и порталов. |
| [16.8.3](https://github.com/react/react/releases/tag/v16.8.3) | 21.02.2019 | Исправления рендера и полей ввода. В ESLint-плагине появилось правило `exhaustive-deps`. |
| [16.8.4](https://github.com/react/react/releases/tag/v16.8.4) | 05.03.2019 | Исправление инспектирования `useContext` в DevTools. |
| [16.8.5](https://github.com/react/react/releases/tag/v16.8.5) | 22.03.2019 | Исправления `<select size>` и shallow renderer, более ясные предупреждения. |
| [16.8.6](https://github.com/react/react/releases/tag/v16.8.6) | 28.03.2019 | Исправление `useReducer` и новые предупреждения о `contextType`. |
| [16.10.0](https://github.com/react/react/releases/tag/v16.10.0) | 27.09.2019 | Исправления гидратации и обновлений хуков. |
| [16.10.1](https://github.com/react/react/releases/tag/v16.10.1) | 28.09.2019 | Исправление гидратации `Suspense` в Next.js. |
| [16.10.2](https://github.com/react/react/releases/tag/v16.10.2) | 03.10.2019 | Исправление событий в React Native Web. |
| [16.11.0](https://github.com/react/react/releases/tag/v16.11.0) | 22.10.2019 | Исправление событий во вложенных корнях, перенос экспериментальных API в отдельный канал. |
| [16.12.0](https://github.com/react/react/releases/tag/v16.12.0) | 14.11.2019 | Исправления `useEffect` в приложениях с несколькими корнями и пакета `react-is`. |
| [16.13.1](https://github.com/react/react/releases/tag/v16.13.1) | 19.03.2020 | Исправление очистки эффектов с `Suspense` и ложных предупреждений в классовых компонентах. |
| [17.0.1](https://github.com/react/react/releases/tag/v17.0.1) | 22.10.2020 | Исправление совместимости с IE11. |
| [17.0.2](https://github.com/react/react/releases/tag/v17.0.2) | 22.03.2021 | Убрали зависимость, вызывавшую предупреждение о `SharedArrayBuffer`. |
| [18.1.0](https://github.com/react/react/releases/tag/v18.1.0) | 26.04.2022 | Исправления transitions и гидратации, ускорение потокового SSR. |
| [18.2.0](https://github.com/react/react/releases/tag/v18.2.0) | 14.06.2022 | Исправления гидратации и стек компонентов в `onRecoverableError`. |
| [19.1.1](https://github.com/react/react/releases/tag/v19.1.1) | 28.07.2025 | Исправление Owner Stack. |
| [19.0.1](https://github.com/react/react/releases/tag/v19.0.1), [19.1.2](https://github.com/react/react/releases/tag/v19.1.2), [19.2.1](https://github.com/react/react/releases/tag/v19.2.1) | 03.12.2025 | Исправление критической уязвимости в пакетах React Server Components. |
| [19.0.2](https://github.com/react/react/releases/tag/v19.0.2), [19.1.3](https://github.com/react/react/releases/tag/v19.1.3), [19.2.2](https://github.com/react/react/releases/tag/v19.2.2) | 11.12.2025 | Первые исправления отказа в обслуживании и раскрытия исходного кода Server Functions. |
| [19.0.3](https://github.com/react/react/releases/tag/v19.0.3), [19.1.4](https://github.com/react/react/releases/tag/v19.1.4), [19.2.3](https://github.com/react/react/releases/tag/v19.2.3) | 11.12.2025 | Дополнительная защита от зацикливания в Server Functions. |
| [19.0.4](https://github.com/react/react/releases/tag/v19.0.4), [19.1.5](https://github.com/react/react/releases/tag/v19.1.5), [19.2.4](https://github.com/react/react/releases/tag/v19.2.4) | 26.01.2026 | Дополнительная защита от отказа в обслуживании в серверных пакетах. |
| [19.0.5](https://github.com/react/react/releases/tag/v19.0.5), [19.1.6](https://github.com/react/react/releases/tag/v19.1.6), [19.2.5](https://github.com/react/react/releases/tag/v19.2.5) | 08.04.2026 | Дополнительные проверки циклических ссылок. |
| [19.0.6](https://github.com/react/react/releases/tag/v19.0.6), [19.1.7](https://github.com/react/react/releases/tag/v19.1.7), [19.2.6](https://github.com/react/react/releases/tag/v19.2.6) | 06.05.2026 | Проверки типов и производительность серверных пакетов. |
| [19.0.7](https://github.com/react/react/releases/tag/v19.0.7), [19.1.8](https://github.com/react/react/releases/tag/v19.1.8), [19.2.7](https://github.com/react/react/releases/tag/v19.2.7) | 01.06.2026 | Исправление потери полей `FormData` в Server Actions. |
| [19.0.8](https://github.com/react/react/releases/tag/v19.0.8), [19.1.9](https://github.com/react/react/releases/tag/v19.1.9), [19.2.8](https://github.com/react/react/releases/tag/v19.2.8) | 21.07.2026 | Ускорение декодирования в серверных пакетах. |
| [19.0.9](https://github.com/react/react/releases/tag/v19.0.9), [19.1.10](https://github.com/react/react/releases/tag/v19.1.10), [19.2.9](https://github.com/react/react/releases/tag/v19.2.9), [19.3.1](https://github.com/react/react/releases/tag/v19.3.1) | 14.10.2026 | Изменения транспортного протокола React Server Components. |

</details>
