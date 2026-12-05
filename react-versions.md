<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [React 16.8–16.14 — хуки и JSX](#react-1681614--хуки-и-jsx)
  - [Что вспомнить из 16.8](#что-вспомнить-из-168)
  - [Проверки и новый JSX-трансформ](#проверки-и-новый-jsx-трансформ)
- [React 17 — события и поэтапное обновление](#react-17--события-и-поэтапное-обновление)
- [React 18 — обновления интерфейса и эффекты](#react-18--обновления-интерфейса-и-эффекты)
  - [Точка входа и автоматическая группировка](#точка-входа-и-автоматическая-группировка)
  - [Отзывчивый поиск](#отзывчивый-поиск)
  - [Проверка очистки эффектов и серверный HTML](#проверка-очистки-эффектов-и-серверный-html)
- [React 19 — формы, refs и серверные компоненты](#react-19--формы-refs-и-серверные-компоненты)
  - [Отправка формы и состояние ожидания](#отправка-формы-и-состояние-ожидания)
  - [Оптимистичное обновление](#оптимистичное-обновление)
  - [Ref как проп и короткий синтаксис контекста](#ref-как-проп-и-короткий-синтаксис-контекста)
  - [Suspense, use и граница сервера](#suspense-use-и-граница-сервера)
- [React 19.1–19.3 — отладка, скрытые вкладки и анимация](#react-191193--отладка-скрытые-вкладки-и-анимация)
  - [React 19.1 — кто создал этот компонент](#react-191--кто-создал-этот-компонент)
  - [React 19.2 — сохранить черновик и отделить событие от подписки](#react-192--сохранить-черновик-и-отделить-событие-от-подписки)
  - [React 19.3 — анимация обновления и refs на фрагментах](#react-193--анимация-обновления-и-refs-на-фрагментах)
- [Как обновить проект с React 16.8](#как-обновить-проект-с-react-168)
- [Справочник по остальным релизам](#справочник-по-остальным-релизам)

<!-- END contents -->

# Версии React

Этот конспект рассчитан на разработчика, который последний раз работал с React 16.8. Примеры начинаются со знакомых хуков и доходят до React 19.3. Даты в хронологии соответствуют публикации пакета `react` в npm (UTC). [Реестр npm](https://registry.npmjs.org/react) · [Релизы React](https://github.com/react/react/releases)

| Версия | Что встретишь в коде |
| --- | --- |
| [16.8–16.14](#react-1681614--хуки-и-jsx) | Привычные хуки, проверки зависимостей, JSX без импорта `React` |
| [17](#react-17--события-и-поэтапное-обновление) | События без `event.persist()`, делегирование на уровне корня |
| [18](#react-18--обновления-интерфейса-и-эффекты) | `createRoot`, автоматическая группировка обновлений, отзывчивый поиск, повторная проверка эффектов |
| [19](#react-19--формы-refs-и-серверные-компоненты) | Действия форм, оптимистичные обновления, `ref` как проп, `use` и Server Components |
| [19.1–19.3](#react-191193--отладка-скрытые-вкладки-и-анимация) | Отладка, скрытые вкладки с сохранением состояния, `useEffectEvent`, анимация переходов |

## React 16.8–16.14 — хуки и JSX

### Что вспомнить из 16.8

**16.8.0 · 6 февраля 2019.** Функциональный компонент получил состояние через `useState` и `useReducer`, эффекты через `useEffect`, доступ к контексту через `useContext` и refs через `useRef`. Основная модель осталась прежней. Каждый рендер получает свой снимок props и state. Вызов setter планирует следующий рендер, а функция обновления получает актуальное предыдущее значение из очереди. [Анонс React 16.8](https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html) · [Состояние как снимок](https://react.dev/learn/state-as-a-snapshot)

```jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  function addTwo() {
    setCount(value => value + 1);
    setCount(value => value + 1);
  }

  return <button type="button" onClick={addTwo}>Счётчик ({count})</button>;
}
```

Два вызова `setCount(count + 1)` в том же обработчике поставили бы в очередь одно и то же значение. Этот принцип действует и в React 19. Обычные хуки вызывай на верхнем уровне компонента или своего хука. Производные значения вроде количества отфильтрованных строк можно вычислять в рендере. Эффект нужен для синхронизации с внешней системой, например для подписки, таймера или интеграции с DOM. [Правила хуков](https://react.dev/reference/rules/rules-of-hooks) · [Когда нужен эффект](https://react.dev/learn/you-might-not-need-an-effect)

### Проверки и новый JSX-трансформ

- **16.8.3 · 21 февраля 2019.** В сопутствующем ESLint-плагине появилось правило `exhaustive-deps`. Если эффект читает `roomId`, зависимость помогает переподписаться, когда пользователь выбирает другую комнату. [Релиз 16.8.3](https://github.com/react/react/releases/tag/v16.8.3)
- **16.9.0 · 8 августа 2019.** Асинхронный `act` позволяет дождаться обновлений React перед проверкой результата в тесте. `<Profiler>` измеряет работу выбранной части дерева. Старые имена методов жизненного цикла классов начали выдавать предупреждения. [Анонс React 16.9](https://legacy.reactjs.org/blog/2019/08/08/react-v16.9.0.html)
- **16.13.0 · 26 февраля 2020.** В разработке появилось предупреждение об обновлении одного компонента во время рендера другого. Например, вызов `onSelect(item)` в теле дочернего компонента стоит перенести в обработчик выбора, если обновление должно происходить по клику. [Анонс React 16.13](https://legacy.reactjs.org/blog/2020/02/26/react-v16.13.0.html)
- **16.14.0 · 14 октября 2020.** Появилась поддержка автоматического JSX-трансформа. В файле с одним лишь `return <h1>Заметки</h1>` можно убрать `import React from 'react'` после включения трансформа в сборке. Именованные импорты вроде `useState` остаются. В React 19 новый трансформ обязателен. [Новый JSX-трансформ](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html) · [Переход на React 19](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)

## React 17 — события и поэтапное обновление

**17.0.0 · 20 октября 2020.** React DOM перенёс делегирование событий с `document` на контейнеры отдельных корней. Это упростило поэтапное обновление, когда на одной странице живут части приложения на разных версиях React. При переносе старого кода проверь обработчики на `document`, особенно если они рассчитывали на прежний порядок вызовов или на `stopPropagation()`. `onScroll` перестал имитировать всплытие: обработчик ставь на прокручиваемый элемент. [Анонс React 17](https://legacy.reactjs.org/blog/2020/10/20/react-v17.html) · [Разбор изменений событий](https://legacy.reactjs.org/blog/2020/08/10/react-v17-rc.html)

В React DOM 16 объекты событий переиспользовались. Если обработчик читал событие после `await`, ему приходилось сохранять нужное значение заранее или вызвать `event.persist()`. С 17 объект события доступен и после паузы. Значение поля на момент события всё равно лучше снять сразу, поскольку пользователь может продолжить ввод до завершения запроса.

```jsx
function TitleInput({ saveDraft }) {
  async function handleBlur(event) {
    const title = event.currentTarget.value;
    await saveDraft(title);
  }

  return (
    <label>
      Заголовок
      <input name="title" onBlur={handleBlur} />
    </label>
  );
}
```

`currentTarget` описывает элемент текущего обработчика, поэтому в примере его читают синхронно. В React 17 функция очистки `useEffect` при размонтировании также стала выполняться асинхронно. Для операций, которым нужно синхронное взаимодействие с раскладкой DOM, существует `useLayoutEffect`. [Объекты событий](https://react.dev/reference/react-dom/components/common#react-event-object) · [Время очистки эффектов в React 17](https://legacy.reactjs.org/blog/2020/08/10/react-v17-rc.html#effect-cleanup-timing)

## React 18 — обновления интерфейса и эффекты

**18.0.0 · 29 марта 2022.** Новый корень включает автоматическую группировку обновлений и позволяет React прерывать и возобновлять менее срочный рендер. Для кода компонента это усиливает старое требование к чистому рендеру. Запрос при клике запускай из обработчика, подписку на внешнюю систему — из эффекта. [Анонс React 18](https://react.dev/blog/2022/03/29/react-v18)

### Точка входа и автоматическая группировка

```jsx
// React 16.8–17
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(<App />, document.getElementById('root'));
```

```jsx
// React 18+
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const root = createRoot(document.getElementById('root'));
root.render(<StrictMode><App /></StrictMode>);
```

В примере на странице уже есть `<div id="root"></div>`. С React 18 старый `ReactDOM.render` оставлял приложение в режиме совместимости с поведением React 17. В 19 этот API удалили. Если контейнер уже содержит HTML от сервера, используй `hydrateRoot(container, <App />)`. Для отдельного виджета, который позже нужно убрать, сохрани объект корня и вызови `root.unmount()`. [Руководство по переходу на React 18](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)

```jsx
setTimeout(() => {
  setCount(count => count + 1);
  setExpanded(expanded => !expanded);
}, 1000);
```

В React 16.8–17 изменения из такого таймера обычно приводили к двум отдельным рендерам. С `createRoot` React группирует их, как раньше делал в своих обработчиках событий. То же касается продолжений промисов и нативных обработчиков. Если после setter старый код сразу измеряет DOM, проверь этот участок при миграции. `flushSync` оставляют для редких случаев, когда сторонней интеграции действительно нужен уже обновлённый DOM до конца текущего колбэка. [Группировка обновлений](https://react.dev/blog/2022/03/08/react-18-upgrade-guide#automatic-batching)

### Отзывчивый поиск

`useDeferredValue` даёт тяжёлой части дерева прежнее значение, пока React готовит новый результат. В примере `memo` позволяет списку пропустить срочный рендер, когда отложенный запрос и ссылка на `items` остались прежними.

```jsx
import { memo, useDeferredValue, useState } from 'react';

const Results = memo(function Results({ items, query }) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = items.filter(item =>
    item.title.toLowerCase().includes(normalizedQuery)
  );

  return (
    <ul>
      {matches.map(item => <li key={item.id}>{item.title}</li>)}
    </ul>
  );
});

function Search({ items }) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  return (
    <search>
      <label>
        Поиск
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <section aria-label="Результаты" aria-busy={query !== deferredQuery}>
        <Results items={items} query={deferredQuery} />
      </section>
    </search>
  );
}
```

Если ты сам вызываешь setter для менее срочной части интерфейса, можно пометить обновление через `startTransition(() => setActiveTab(tab))` или использовать `useTransition` для флага `isPending`. Значение управляемого поля ввода обновляй сразу. Откладывание рендера само по себе не сокращает число сетевых запросов, поэтому задержка перед запросом и кэширование остаются отдельными задачами. [`useDeferredValue`](https://react.dev/reference/react/useDeferredValue) · [`useTransition`](https://react.dev/reference/react/useTransition)

### Проверка очистки эффектов и серверный HTML

С `StrictMode` на уровне корня React 18 в режиме разработки проверяет последовательность «запуск → очистка → запуск» при первом монтировании. Если таймер начинает срабатывать дважды, очистка должна отменить именно тот таймер, который создал эффект.

```jsx
import { useEffect, useState } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds(value => value + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return <p>Прошло секунд: {seconds}</p>;
}
```

Потоковый SSR позволяет серверу отправить оболочку страницы и fallback из `Suspense`, а готовое содержимое дослать позже. Гидратация подключает клиентский React к серверной разметке. Первый клиентский рендер должен ей соответствовать. Для связей вроде `label` и `input` можно вызвать `const id = useId()` и передать его в `htmlFor` и `id`. Для `key` списка используй идентификатор из данных. Для библиотек внешних хранилищ появился `useSyncExternalStore`, а для библиотек CSS-in-JS — `useInsertionEffect`. [`StrictMode`](https://react.dev/reference/react/StrictMode) · [`hydrateRoot`](https://react.dev/reference/react-dom/client/hydrateRoot) · [`useId`](https://react.dev/reference/react/useId) · [Новые хуки React 18](https://react.dev/blog/2022/03/29/react-v18#new-hooks)

**18.3.0 · 25 апреля 2024.** Добавил предупреждения перед переходом на 19. Они помогают найти строковые refs, `findDOMNode`, старый контекст классов и `defaultProps` функциональных компонентов. **18.3.1 · 26 апреля 2024** добавил импорт `act` из `react`. [Руководство по переходу на React 19](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) · [Релиз 18.3.1](https://github.com/react/react/releases/tag/v18.3.1)

## React 19 — формы, refs и серверные компоненты

**19.0.0 · 5 декабря 2024.** В React появились асинхронные Actions, поддержка функций в `<form action>` и API `use`. В функциональные компоненты можно передавать `ref` как проп. React 19 также стабилизировал Server Components и Server Functions для приложений на совместимых фреймворках. [Анонс React 19](https://react.dev/blog/2024/12/05/react-19)

### Отправка формы и состояние ожидания

В коде на 16.8 обработчик `onSubmit` сам вызывал `event.preventDefault()`, собирал `FormData` и управлял состояниями отправки и результата. В React 19 функция в `action` получает `FormData` автоматически. `useActionState` передаёт действию предыдущий результат и хранит новый. Флаг ожидания можно взять из этого хука или прочитать внутри дочернего компонента формы через `useFormStatus`.

В примере `saveNote(text)` — переданная приложением функция, которая возвращает промис и отклоняет его при ошибке сохранения. Поле управляемое, поэтому черновик сохраняется при сбое. После успешного сохранения код очищает его явно.

```jsx
import { useActionState, useId, useState } from 'react';
import { useFormStatus } from 'react-dom';

function SaveButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Сохраняю…' : 'Сохранить'}
    </button>
  );
}

function NoteForm({ saveNote }) {
  const fieldId = useId();
  const [draft, setDraft] = useState('');
  const [message, formAction, pending] = useActionState(
    async (_previousMessage, formData) => {
      const text = String(formData.get('note') ?? '').trim();
      if (!text) return 'Введи текст заметки.';

      try {
        await saveNote(text);
        setDraft('');
        return 'Заметка сохранена.';
      } catch {
        return 'Сохранить не удалось. Попробуй ещё раз.';
      }
    },
    ''
  );

  return (
    <form action={formAction}>
      <label htmlFor={fieldId}>Текст заметки</label>
      <textarea
        id={fieldId}
        name="note"
        required
        readOnly={pending}
        value={draft}
        onChange={event => setDraft(event.target.value)}
      />
      <SaveButton />
      <p role="status">{message}</p>
    </form>
  );
}
```

`useFormStatus` читает состояние ближайшей родительской формы, поэтому он находится в `SaveButton`. Для простого поля без `value` React сам сбрасывает значение после успешного завершения action. Возвращённая строка с ошибкой тоже считается нормальным завершением функции, поэтому в примере сохранение черновика контролирует сам компонент. `saveNote` в обычном клиентском приложении может вызывать HTTP API. В приложении с поддержкой Server Functions форму также можно связать с серверной функцией. [`useActionState`](https://react.dev/reference/react/useActionState) · [`useFormStatus`](https://react.dev/reference/react-dom/hooks/useFormStatus) · [Действия форм](https://react.dev/reference/react-dom/components/form)

### Оптимистичное обновление

`useOptimistic` временно показывает ожидаемое состояние, пока сохраняется подтверждённое. Например, после нажатия «В избранное» состояние кнопки меняется сразу. Если `persistFavorite(next)` отклонит промис, подтверждённое состояние останется прежним и React вернёт к нему кнопку. В случае успеха действие принимает новое состояние как подтверждённое.

```jsx
import { useActionState, useOptimistic } from 'react';

function FavoriteButton({ initialFavorite, persistFavorite }) {
  const [result, toggle, pending] = useActionState(async previous => {
    const next = !previous.favorite;
    setOptimisticFavorite(next);

    try {
      await persistFavorite(next);
      return { favorite: next, message: '' };
    } catch {
      return { ...previous, message: 'Не удалось сохранить изменение.' };
    }
  }, { favorite: initialFavorite, message: '' });
  const [favorite, setOptimisticFavorite] = useOptimistic(result.favorite);

  return (
    <form action={toggle}>
      <button type="submit" aria-pressed={favorite} disabled={pending}>
        В избранном
      </button>
      <p role="status">{result.message}</p>
    </form>
  );
}
```

Вызывай setter оптимистичного состояния внутри Action или Transition. При работе со списком итоговые данные, например выданный сервером ID, бери из подтверждённого ответа. [`useOptimistic`](https://react.dev/reference/react/useOptimistic)

### Ref как проп и короткий синтаксис контекста

В React 16.8–18 для передачи ref сквозь функциональный компонент нужен был `forwardRef`. В React 19 компонент может получить `ref` в props и направить его на нужный DOM-узел. Существующий `forwardRef` продолжает работать, что позволяет библиотеке сохранить совместимость с React 18.

```jsx
import { forwardRef } from 'react';

// React 16.8–18
const LegacySearchInput = forwardRef(function LegacySearchInput({ name }, ref) {
  return <input type="search" name={name} ref={ref} />;
});

// React 19+
function SearchInput({ name, ref }) {
  return <input type="search" name={name} ref={ref} />;
}
```

Для контекста прежняя запись `<ThemeContext.Provider value={theme}>` продолжает работать. С React 19 можно написать `<ThemeContext value={theme}>`. Чтение через `useContext(ThemeContext)` сохраняется. [Ref как проп](https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop) · [`createContext`](https://react.dev/reference/react/createContext)

Callback ref теперь может вернуть функцию очистки. При миграции TypeScript-кода проверь краткие колбэки вроде `ref={node => (input = node)}`: присваивание возвращает узел. Если нужна только запись переменной, используй тело с фигурными скобками, `ref={node => { input = node; }}`. [Очистка callback refs](https://react.dev/blog/2024/04/25/react-19-upgrade-guide#ref-cleanups-required)

### Suspense, use и граница сервера

В 16.8 можно было поставить `Suspense` вокруг компонента, загружаемого через `lazy`. React 18 добавил потоковый SSR с границами `Suspense`. React 19 добавил `use(promise)` для чтения результата промиса в рендере. Пока промис ожидает, ближайшая граница показывает `fallback`. При отклонении промиса ошибку обрабатывает ближайшая граница ошибок.

```jsx
'use client';

import { Suspense, use } from 'react';

function NoteList({ notesPromise }) {
  const notes = use(notesPromise);

  return <ul>{notes.map(note => <li key={note.id}>{note.title}</li>)}</ul>;
}

export function NotesPanel({ notesPromise }) {
  return (
    <Suspense fallback={<p role="status">Загружаю заметки…</p>}>
      <NoteList notesPromise={notesPromise} />
    </Suspense>
  );
}
```

`notesPromise` должен быть одним и тем же объектом при повторном рендере одной загрузки. Его может дать совместимый источник данных или Server Component. Создание нового `fetch(...)` прямо в рендере клиента будет создавать новые промисы. Запрос из обычного `useEffect` не активирует границу `Suspense`. `use` также умеет читать контекст и, в отличие от обычных хуков, допускает вызовы в условиях и циклах внутри компонента или хука. [`use`](https://react.dev/reference/react/use) · [`Suspense`](https://react.dev/reference/react/Suspense)

SSR готовит HTML для браузера. Server Components выполняются в отдельной серверной среде и могут сами обращаться к источникам данных. В приложении на совместимом фреймворке серверная страница может начать загрузку и передать промис в `NotesPanel` из предыдущего примера. Здесь `loadNotes()` — серверная функция чтения, которая возвращает промис с массивом обычных объектов `{ id, title }`.

```jsx
import { NotesPanel } from './NotesPanel';
import { loadNotes } from './notes-data';

export default function NotesPage() {
  const notesPromise = loadNotes();
  return <NotesPanel notesPromise={notesPromise} />;
}
```

Фреймворк передаёт сериализуемый результат промиса через границу сервера и клиента. Если страница сама должна обработать результат до рендера, серверный компонент может быть асинхронным и вызвать `await loadNotes()`. Директива `'use client'` обозначает границу клиентского модульного дерева, а `'use server'` обозначает Server Function, которую фреймворк позволяет вызвать с клиента. [Server Components](https://react.dev/reference/rsc/server-components) · [Server Functions](https://react.dev/reference/rsc/server-functions) · [Директива `use client`](https://react.dev/reference/rsc/use-client)

## React 19.1–19.3 — отладка, скрытые вкладки и анимация

### React 19.1 — кто создал этот компонент

**19.1.0 · 28 марта 2025.** `captureOwnerStack()` помогает в разработке найти компоненты, которые создали элемент. Например, компонент разметки может вывести переданную ему кнопку через `children`. Стек владельцев помогает найти экран, где вызвали `<SaveButton />`, даже если в итоговом дереве между экраном и кнопкой есть обёртки. В этом же релизе улучшили планирование гидратации и работу `Suspense`. [Релиз 19.1.0](https://github.com/react/react/releases/tag/v19.1.0) · [`captureOwnerStack`](https://react.dev/reference/react/captureOwnerStack)

### React 19.2 — сохранить черновик и отделить событие от подписки

**19.2.0 · 1 октября 2025.** `<Activity>` скрывает часть интерфейса с сохранением локального состояния. При скрытии React очищает эффекты поддерева, при показе запускает их снова. Например, если редактор скрыть условием `showEditor && <Editor />`, после возврата локальный черновик создастся заново. С `Activity` тот же редактор продолжит работу с прежним черновиком.

```jsx
import { Activity, useState } from 'react';

function Editor() {
  const [draft, setDraft] = useState('');

  return (
    <label>
      Черновик
      <textarea value={draft} onChange={event => setDraft(event.target.value)} />
    </label>
  );
}

function EditorPanel() {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <button type="button" aria-expanded={visible} onClick={() => setVisible(value => !value)}>
        Редактор
      </button>
      <Activity mode={visible ? 'visible' : 'hidden'}>
        <Editor />
      </Activity>
    </>
  );
}
```

`useEffectEvent` помогает отделить причину пересоздания подписки от данных, которые нужны только при срабатывании события. В примере `subscribeToRoom(roomId, listener)` возвращает функцию отписки. При выборе другой комнаты эффект пересоздаёт подписку. При смене языка текущая подписка остаётся, а новое сообщение передаётся обработчику с актуальным языком.

```jsx
import { useEffect, useEffectEvent } from 'react';

function RoomUpdates({ roomId, locale, subscribeToRoom, announce }) {
  const onMessage = useEffectEvent(message => {
    announce(message, locale);
  });

  useEffect(() => {
    return subscribeToRoom(roomId, message => onMessage(message));
  }, [roomId, subscribeToRoom]);

  return null;
}
```

`roomId` и `subscribeToRoom` остаются зависимостями эффекта, потому что определяют саму подписку. Effect Event предназначен для вызова из эффекта или его подписки. React 19.2 также добавил React Performance Tracks в панель Performance браузера и продолжение частично пререндированной страницы на сервере. [Анонс React 19.2](https://react.dev/blog/2025/10/01/react-19-2) · [`Activity`](https://react.dev/reference/react/Activity) · [`useEffectEvent`](https://react.dev/reference/react/useEffectEvent)

### React 19.3 — анимация обновления и refs на фрагментах

**19.3.0 · 9 сентября 2026.** `<ViewTransition>` стал стабильным. React связывает подходящее обновление внутри этой границы с браузерным View Transition API. В примере кнопка остаётся на месте и сохраняет фокус, а React анимирует смену выбранного варианта.

```jsx
import { startTransition, useState, ViewTransition } from 'react';

function Preview() {
  const [compact, setCompact] = useState(false);

  return (
    <>
      <button type="button" onClick={() => startTransition(() => setCompact(value => !value))}>
        Сменить вид
      </button>
      <ViewTransition>
        <p key={compact ? 'compact' : 'full'}>
          {compact ? 'Краткий вид' : 'Полный вид'}
        </p>
      </ViewTransition>
    </>
  );
}
```

В браузере без View Transition API состояние меняется обычным образом. Для пользователей, предпочитающих меньше движения, анимацию можно отключить в CSS.

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

Явный `<Fragment ref={groupRef}>` теперь даёт доступ к группе DOM-элементов, например для перевода фокуса через `groupRef.current?.focus()`. Для компонента, которому во время рендера нужен браузер, можно вызвать `use(browser())` внутри границы `Suspense`. Импортируй `use` из `react`, а `browser` из `react-dom`. При серверном рендере такая граница отдаст fallback. [Анонс React 19.3](https://react.dev/blog/2026/09/09/react-19-3) · [`ViewTransition`](https://react.dev/reference/react/ViewTransition) · [`Fragment`](https://react.dev/reference/react/Fragment)

## Как обновить проект с React 16.8

1. **Проверь сборку и зависимости.** Найди используемые версии `react`, `react-dom` и библиотек с peer-зависимостью от React. Включи автоматический JSX-трансформ. В TypeScript обновляй также `@types/react` и `@types/react-dom`.
2. **При переходе на 18 замени точку входа.** Используй `createRoot` для клиентского приложения или `hydrateRoot` для серверного HTML. Проверь таймеры, подписки и работу с DOM сразу после setter. Запусти приложение с `StrictMode` и проверь очистку эффектов.
3. **Перед переходом на 19 разбери предупреждения в 18.3.** Замени строковые refs, `findDOMNode` и старый контекст классов. Для `defaultProps` у функционального компонента можно использовать параметры по умолчанию. В тестах импортируй `act` из `react`. Старые `ReactDOM.render` и `ReactDOM.hydrate` в 19 уже удалены.
4. **Перепроверь пользовательские сценарии.** Отправь форму успешно и с ошибкой, проверь сохранение черновика, нативные обработчики на `document` и расхождения серверного и клиентского HTML, если есть SSR. Добавляй новые API в тех местах, где они упрощают существующий код. Привычные контролируемые формы, `useState` и `useEffect` продолжают работать.

[Руководство по переходу на React 18](https://react.dev/blog/2022/03/08/react-18-upgrade-guide) · [Руководство по переходу на React 19](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)

**React Compiler 1.0 · 7 октября 2025.** Компилятор автоматически мемоизирует подходящий код при сборке, когда проект его подключает. Это отдельный инструмент со своим номером версии. Обновиться на React 19 можно со старой конфигурацией мемоизации, а компилятор подключить отдельно. [Анонс React Compiler 1.0](https://react.dev/blog/2025/10/07/react-compiler-1)

## Справочник по остальным релизам

<details>
<summary>Даты и примечания к остальным релизам</summary>

| Версия | Дата | Изменения |
| --- | --- | --- |
| [16.8.1](https://github.com/react/react/releases/tag/v16.8.1) | 06.02.2019 | Совместимость React DOM, Test Renderer и Test Utils. |
| [16.8.2](https://github.com/react/react/releases/tag/v16.8.2) | 14.02.2019 | Исправления эффектов, refs и порталов. |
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
