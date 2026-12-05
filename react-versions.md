<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Состояние, вычисления и эффекты](#состояние-вычисления-и-эффекты)
  - [Что хранить в состоянии](#что-хранить-в-состоянии)
  - [Когда нужен эффект](#когда-нужен-эффект)
  - [Как прочитать актуальные данные без переподписки](#как-прочитать-актуальные-данные-без-переподписки)
- [Отзывчивый ввод и сохранение состояния](#отзывчивый-ввод-и-сохранение-состояния)
  - [Тяжёлый список рядом с полем ввода](#тяжёлый-список-рядом-с-полем-ввода)
  - [Когда черновик сохраняется, а когда сбрасывается](#когда-черновик-сохраняется-а-когда-сбрасывается)
- [Формы и изменения на сервере](#формы-и-изменения-на-сервере)
  - [Сохранить заметку и обработать отказ](#сохранить-заметку-и-обработать-отказ)
  - [Показать изменение сразу и снять его при ошибке](#показать-изменение-сразу-и-снять-его-при-ошибке)
- [Загрузка данных и граница сервера](#загрузка-данных-и-граница-сервера)
  - [Показать заглушку, пока данные загружаются](#показать-заглушку-пока-данные-загружаются)
  - [Оставить доступ к данным на сервере](#оставить-доступ-к-данным-на-сервере)
- [DOM, фокус и переходы](#dom-фокус-и-переходы)
  - [Передать ref через компонент](#передать-ref-через-компонент)
  - [Анимировать смену содержимого](#анимировать-смену-содержимого)
- [Как обновить проект с React 16.8](#как-обновить-проект-с-react-168)
- [Когда появились эти возможности](#когда-появились-эти-возможности)

<!-- END contents -->

# Версии React

С 16.8 в React появились новые способы отрисовывать тяжёлый интерфейс, отправлять формы и получать данные. Если ты возвращаешься к React после перерыва, начни с задачи, которую собираешься решать. Даты и ссылки на релизы собраны в конце.

## Состояние, вычисления и эффекты

### Что хранить в состоянии

Храни то, что пользователь или приложение действительно меняет. Например, у списка заметок меняется выбранный фильтр. Количество видимых заметок можно вычислить из списка и фильтра при рендере. Если складывать его в отдельный `useState` и обновлять через `useEffect`, за одно изменение фильтра получится лишний рендер и два значения придётся синхронизировать.

```jsx
import { useState } from 'react';

function OpenNotes({ notes }) {
  const [onlyOpen, setOnlyOpen] = useState(false);
  const visibleNotes = onlyOpen ? notes.filter(note => !note.done) : notes;

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={onlyOpen}
          onChange={event => setOnlyOpen(event.target.checked)}
        />
        Только открытые
      </label>
      <p>Показано: {visibleNotes.length}</p>
      <ul>
        {visibleNotes.map(note => <li key={note.id}>{note.title}</li>)}
      </ul>
    </>
  );
}
```

Если новый state зависит от предыдущего, передай setter функцию. Например, два вызова `setCount(count + 1)` в одном обработчике прочитают одинаковый `count`. Два вызова `setCount(value => value + 1)` применятся по очереди и увеличат счётчик на два. Это работает и когда React объединяет обновления из обработчика, промиса или таймера в один рендер. [Состояние как снимок](https://react.dev/learn/state-as-a-snapshot) · [Что можно вычислить при рендере](https://react.dev/learn/you-might-not-need-an-effect)

### Когда нужен эффект

Используй `useEffect`, когда компонент должен синхронизироваться с внешним миром. Таймер должен запуститься, пока компонент отображается, и остановиться после его ухода. А запрос для сохранения заметки относится к действию пользователя и может запускаться из обработчика отправки формы.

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

Если `StrictMode` на уровне корня запускает эффект, очищает его и запускает снова в режиме разработки, в примере останется один таймер. Для подписки действует то же правило. Укажи зависимости, которые определяют, **к чему** подписываешься, и верни отписку из эффекта. [Синхронизация с помощью эффектов](https://react.dev/learn/synchronizing-with-effects) · [Strict Mode](https://react.dev/reference/react/StrictMode)

### Как прочитать актуальные данные без переподписки

Смена комнаты требует другой подписки. Смена языка уведомлений требует другого текста, когда приходит сообщение. `useEffectEvent` позволяет читать актуальный язык внутри колбэка подписки, при этом зависимости эффекта описывают подключение к комнате. В примере `subscribeToRoom(roomId, listener)` возвращает отписку.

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

Если `roomId` изменится, эффект закроет старую подписку и откроет новую. Если изменится только `locale`, очередное уведомление получит новый язык при той же подписке. Вызывай Effect Event из эффекта или его подписки, как в примере. [`useEffectEvent`](https://react.dev/reference/react/useEffectEvent)

## Отзывчивый ввод и сохранение состояния

### Тяжёлый список рядом с полем ввода

Начни с обычной фильтрации, как в `OpenNotes`. Если на реальных данных список заметно тормозит ввод, дай полю обновляться сразу, а списку — на короткое время сохранить предыдущие результаты. `useDeferredValue` возвращает отложенный вариант запроса. `memo` даёт списку пропустить срочный рендер, если запрос и ссылка на `items` остались прежними.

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

Если ты сам управляешь setter для тяжёлого обновления, вызови `startTransition(() => setActiveTab(tab))` или возьми `useTransition`, если нужно показать `isPending`. Значение управляемого поля ввода обновляй сразу. Откладывание рендера само по себе не сокращает число сетевых запросов. Если цель — сократить запросы, настрой отдельно задержку или кэширование. [`useDeferredValue`](https://react.dev/reference/react/useDeferredValue) · [`useTransition`](https://react.dev/reference/react/useTransition)

### Когда черновик сохраняется, а когда сбрасывается

Если пользователь сворачивает редактор и потом возвращается, `<Activity>` помогает сохранить локальный черновик. Скрытое поддерево перестаёт выполнять свои эффекты, при повторном показе React запускает их снова.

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

Если пользователь переключает **саму заметку**, её редактору может понадобиться чистое состояние. `<Editor key={note.id} />` даёт React новую идентичность при смене ID. А `visible && <Editor />` размонтирует редактор каждый раз, когда пользователь скрывает его. Выбери вариант по ожидаемому поведению черновика. [Сохранение и сброс состояния](https://react.dev/learn/preserving-and-resetting-state) · [`Activity`](https://react.dev/reference/react/Activity)

## Формы и изменения на сервере

### Сохранить заметку и обработать отказ

При ручной отправке через `onSubmit` обработчик собирает `FormData` и сам хранит признаки ожидания и результата. Функция в `<form action>` получает `FormData` автоматически. `useActionState` хранит ответ действия и состояние ожидания, а `useFormStatus` позволяет кнопке внутри формы узнать, идёт ли отправка.

В примере `saveNote(text)` — функция приложения, которая возвращает промис и отклоняет его при сбое. Пока идёт сохранение, кнопка выключена. При отказе текст остаётся в поле и пользователь может повторить отправку.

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

`useFormStatus` читается дочерним компонентом `SaveButton`, потому что он ищет ближайшую родительскую форму. Управляемый черновик очищается только после фактического успеха. Для поля без `value` React сам сбрасывает значение после нормального завершения действия. Возврат строки с сообщением об ошибке тоже считается нормальным завершением, поэтому выбор управляемого поля здесь важен. [Действия форм](https://react.dev/reference/react-dom/components/form) · [`useActionState`](https://react.dev/reference/react/useActionState) · [`useFormStatus`](https://react.dev/reference/react-dom/hooks/useFormStatus)

### Показать изменение сразу и снять его при ошибке

Для «Избранного» можно мгновенно изменить вид кнопки. `useOptimistic` накладывает временное значение поверх подтверждённого, пока выполняется действие. Если `persistFavorite(next)` завершается ошибкой, компонент сохраняет старое подтверждённое состояние и показывает сообщение.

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

В списке временная запись может содержать черновой ID, а после успешного ответа её нужно заменить подтверждённой записью из API. Если пользователь должен дождаться ответа перед дальнейшими действиями, как при оплате, показывай ожидание до подтверждения. [`useOptimistic`](https://react.dev/reference/react/useOptimistic)

## Загрузка данных и граница сервера

### Показать заглушку, пока данные загружаются

`Suspense` полезен, когда соседние части экрана могут уже работать, а одна панель ещё ждёт код через `lazy` или совместимый источник данных. В примере `use` читает тот же `notesPromise` при повторных рендерах. Пока промис ожидает, панель показывает заглушку. Ошибку отклонённого промиса можно обработать внешней границей ошибок.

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

Передавай стабильный промис для одной загрузки из кэша, фреймворка или серверного компонента. Если создать новый `fetch` прямо в рендере клиента, при повторных рендерах будут появляться новые промисы. Обычный запрос из `useEffect` показывай с собственным состоянием загрузки. [`Suspense`](https://react.dev/reference/react/Suspense) · [`use`](https://react.dev/reference/react/use)

### Оставить доступ к данным на сервере

В приложении с поддержкой Server Components серверная страница может начать загрузку и передать её результат или промис в панель из предыдущего примера. `loadNotes()` здесь возвращает промис массива сериализуемых объектов `{ id, title }`.

```jsx
import { NotesPanel } from './NotesPanel';
import { loadNotes } from './notes-data';

export default function NotesPage() {
  const notesPromise = loadNotes();
  return <NotesPanel notesPromise={notesPromise} />;
}
```

`'use client'` отмечает клиентскую границу для кода, которому нужны события, эффекты или состояние. `'use server'` отмечает серверную функцию, которую клиент может вызвать через фреймворк. Если приложение использует только клиентский React, источником данных для такого экрана может остаться обычный HTTP API. SSR готовит HTML страницы и работает также без Server Components. [Server Components](https://react.dev/reference/rsc/server-components) · [Server Functions](https://react.dev/reference/rsc/server-functions) · [Гидратация](https://react.dev/reference/react-dom/client/hydrateRoot)

## DOM, фокус и переходы

### Передать ref через компонент

Например, родитель открывает поиск и переводит фокус в поле, которое отрисовывает дочерний компонент. С функцией, принимающей `ref` как проп, можно направить ref сразу на `input`. В компоненте, который ещё должен работать с React 18, этот же контракт можно реализовать через `forwardRef`.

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

Используй ref для фокуса, измерений и сторонних виджетов. Ref на явном `<Fragment>` даёт доступ к группе элементов без дополнительной DOM-обёртки. Данные, от которых зависит JSX, храни в state. Для значения, нужного целому поддереву, остаётся `useContext`. Современная короткая запись провайдера — `<ThemeContext value={theme}>`. [Ref как проп](https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop) · [`Fragment`](https://react.dev/reference/react/Fragment) · [Контекст](https://react.dev/reference/react/createContext)

### Анимировать смену содержимого

Представь карточку заметки с кнопкой «Показать подробности». При обычном обновлении дополнительный абзац появляется сразу и карточка скачком меняет высоту. С `<ViewTransition>` браузер плавно переходит от вида карточки до клика к виду после клика. Так легче увидеть, что раскрылась та же заметка.

1. **`setExpanded` меняет содержимое.** Дополнительный абзац появляется или исчезает по обычному условию в JSX.
2. **`startTransition` помечает это обновление.** React получает сигнал, что обновление может запустить анимацию. `<ViewTransition>` отмечает часть интерфейса, которая участвует в переходе.
3. **Браузер анимирует два снимка.** React запускает браузерный View Transition API. Браузер фиксирует старый и новый вид карточки, плавно сменяет их и сглаживает изменение размеров. Абзац может исчезнуть из DOM сразу, а его старый вид ещё на мгновение останется в анимации. [Как работает `ViewTransition`](https://react.dev/reference/react/ViewTransition)

```jsx
import { startTransition, useId, useState, ViewTransition } from 'react';

function Preview() {
  const [expanded, setExpanded] = useState(false);
  const previewId = useId();

  function toggleDetails() {
    startTransition(() => setExpanded(current => !current));
  }

  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={previewId}
        onClick={toggleDetails}
      >
        {expanded ? 'Скрыть подробности' : 'Показать подробности'}
      </button>
      <ViewTransition>
        <article id={previewId}>
          <h3>План на пятницу</h3>
          {expanded && <p>Проверить черновик и отправить его команде.</p>}
        </article>
      </ViewTransition>
    </>
  );
}
```

Кнопка находится за пределами анимируемой карточки и сохраняет фокус. Если убрать только обёртку `<ViewTransition>`, кнопка продолжит работать, а карточка переключится без анимации. В браузере без View Transition API результат будет таким же. Для пользователей, предпочитающих меньше движения, отключи анимацию через CSS.

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

Тот же приём подходит для переключения между списком и сеткой или между кратким и подробным видом. Для простого изменения цвета кнопки при наведении достаточно обычного CSS `transition`. [Стилизация переходов в React](https://react.dev/reference/react/ViewTransition#styling-view-transitions)

## Как обновить проект с React 16.8

Сначала выбери точку входа. Для клиентской страницы с пустым контейнером используй `createRoot`. Если контейнер уже содержит HTML от сервера, используй `hydrateRoot(container, <App />)`. Старый `ReactDOM.render` был точкой входа в React 16.8 и удалён в React 19.

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const root = createRoot(document.getElementById('root'));
root.render(<StrictMode><App /></StrictMode>);
```

1. **Проверь сборку.** Обновляй `react` и `react-dom` вместе, проверь версии библиотек и типов. Включи автоматический JSX-трансформ. Он подключает JSX runtime, поэтому в файле с одним JSX импорт объекта `React` больше не нужен.
2. **Проверь пользовательские сценарии.** При обновлении событий проверь нативные подписки на `document`, `stopPropagation()` и прокрутку. В асинхронном обработчике прочитай `event.currentTarget.value` до `await`, чтобы сохранить значение на момент события.
3. **Прогони эффекты и формы.** Проверь очистку подписок в `StrictMode`, сохранение черновика при отказе и действие при повторной отправке. После setter обращайся к обновлённому DOM там, где React уже его применил.
4. **Разбери предупреждения на 18.3 перед переходом на 19.** Проверь строковые refs, `findDOMNode`, старые точки входа и `defaultProps` функциональных компонентов. В тестах импортируй `act` из `react`. При SSR проверь совпадение первого клиентского рендера с серверным HTML.

[Переход на React 18](https://react.dev/blog/2022/03/08/react-18-upgrade-guide) · [Переход на React 19](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) · [Новый JSX-трансформ](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html)

## Когда появились эти возможности

Даты публикации пакета `react` в npm (UTC). [Реестр npm](https://registry.npmjs.org/react) · [Релизы React](https://github.com/react/react/releases)

| Версия | Дата | Изменение |
| --- | --- | --- |
| [16.8.0](https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html) | 06.02.2019 | Хуки для состояния, эффектов, контекста и refs. |
| [16.8.3](https://github.com/react/react/releases/tag/v16.8.3) | 21.02.2019 | Правило `exhaustive-deps` в ESLint-плагине для проверки зависимостей хуков. |
| [16.9.0](https://legacy.reactjs.org/blog/2019/08/08/react-v16.9.0.html) | 08.08.2019 | Асинхронный `act` и `Profiler`. |
| [16.13.0](https://legacy.reactjs.org/blog/2020/02/26/react-v16.13.0.html) | 26.02.2020 | Предупреждение об обновлении другого компонента во время рендера. |
| [16.14.0](https://github.com/react/react/releases/tag/v16.14.0) | 14.10.2020 | Поддержка автоматического JSX-трансформа. |
| [17.0.0](https://legacy.reactjs.org/blog/2020/10/20/react-v17.html) | 20.10.2020 | Делегирование событий на уровне корня, отмена переиспользования объектов событий. |
| [18.0.0](https://react.dev/blog/2022/03/29/react-v18) | 29.03.2022 | Новая точка входа, группировка обновлений, transitions, потоковый SSR. |
| [18.3.0](https://github.com/react/react/releases/tag/v18.3.0) | 25.04.2024 | Предупреждения перед переходом на 19. |
| [18.3.1](https://github.com/react/react/releases/tag/v18.3.1) | 26.04.2024 | Импорт `act` из `react`. |
| [19.0.0](https://react.dev/blog/2024/12/05/react-19) | 05.12.2024 | Actions форм, оптимистичное состояние, `use`, `ref` как проп и Server Components. |
| [19.1.0](https://github.com/react/react/releases/tag/v19.1.0) | 28.03.2025 | `captureOwnerStack` для поиска компонента, создавшего элемент. |
| [19.2.0](https://react.dev/blog/2025/10/01/react-19-2) | 01.10.2025 | `<Activity>`, `useEffectEvent` и React Performance Tracks. |
| [19.3.0](https://react.dev/blog/2026/09/09/react-19-3) | 09.09.2026 | `<ViewTransition>`, refs на фрагментах и `browser()` для веток, которым нужен браузер. |

React Compiler 1.0 вышел 7 октября 2025 года. Он подключается к сборке отдельно и может автоматически мемоизировать компоненты и хуки. [Анонс React Compiler 1.0](https://react.dev/blog/2025/10/07/react-compiler-1)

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
