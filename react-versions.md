<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [React 16 — Fiber, ключи и хуки](#react-16--fiber-ключи-и-хуки)
  - [Как React сопоставляет детей](#как-react-сопоставляет-детей)
  - [Почему ключ по индексу переносит черновик](#почему-ключ-по-индексу-переносит-черновик)
  - [Что хранить в состоянии](#что-хранить-в-состоянии)
  - [Когда нужен эффект](#когда-нужен-эффект)
- [React 17 — корни, события и подготовка планировщика](#react-17--корни-события-и-подготовка-планировщика)
  - [Что поменялось внутри Fiber](#что-поменялось-внутри-fiber)
  - [Что меняется после смены дерева](#что-меняется-после-смены-дерева)
- [React 18 — группировка, прерываемый рендер и гидратация](#react-18--группировка-прерываемый-рендер-и-гидратация)
  - [Render, commit и отрисовка браузером](#render-commit-и-отрисовка-браузером)
  - [Группировка обновлений](#группировка-обновлений)
  - [Приоритеты и прерываемый рендер](#приоритеты-и-прерываемый-рендер)
  - [Тяжёлый список рядом с полем ввода](#тяжёлый-список-рядом-с-полем-ввода)
  - [Что видно у Suspense и при гидратации](#что-видно-у-suspense-и-при-гидратации)
  - [Подписаться на значение вне React](#подписаться-на-значение-вне-react)
- [React 19 — границы Suspense, скрытые деревья и переходы](#react-19--границы-suspense-скрытые-деревья-и-переходы)
  - [React 19.0: что теперь происходит раньше при ожидании](#react-190-что-теперь-происходит-раньше-при-ожидании)
  - [Показать заглушку, пока данные загружаются](#показать-заглушку-пока-данные-загружаются)
  - [Оставить доступ к данным на сервере](#оставить-доступ-к-данным-на-сервере)
  - [Сохранить заметку и обработать отказ](#сохранить-заметку-и-обработать-отказ)
  - [Показать изменение сразу и снять его при ошибке](#показать-изменение-сразу-и-снять-его-при-ошибке)
  - [Передать ref через компонент](#передать-ref-через-компонент)
  - [React 19.1: отладка и порядок гидратации](#react-191-отладка-и-порядок-гидратации)
  - [Когда черновик сохраняется, а когда сбрасывается](#когда-черновик-сохраняется-а-когда-сбрасывается)
  - [Как прочитать актуальные данные без переподписки](#как-прочитать-актуальные-данные-без-переподписки)
  - [Анимировать смену содержимого](#анимировать-смену-содержимого)
- [Изменения в процессе рендера и в движке](#изменения-в-процессе-рендера-и-в-движке)
- [Новые хуки](#новые-хуки)
- [Когда появились эти возможности](#когда-появились-эти-возможности)

<!-- END contents -->

# Версии React

С 16.8 менялись хуки, планирование рендера и работа с серверным HTML. Чтобы понимать эти изменения, полезно разделять три вопроса. **Reconciliation** сопоставляет прежних и новых детей и определяет, кому сохранить состояние. **Планировщик** решает, чьё обновление считать срочным и можно ли отложить остальную работу. **Commit** применяет готовый результат к DOM.

## React 16 — Fiber, ключи и хуки

Fiber появился в React 16.0. В 16.8, с которой начинается этот конспект, поверх той же архитектуры появились хуки. React хранит состояние компонента в дереве, поэтому состояние `useState` или `useReducer` сохраняется, пока React узнаёт тот же компонент между рендерами. [Анонс React 16](https://legacy.reactjs.org/blog/2017/09/26/react-v16.0.html#new-core-architecture) · [Анонс React 16.8](https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html)

### Как React сопоставляет детей

- **Одинаковые тип и позиция под одним родителем.** React обновляет существующий компонент с новыми props и сохраняет его состояние. Для DOM-элемента с тем же тегом он может обновить только изменившиеся свойства.
- **Другой тип или ключ.** React удаляет прежнее поддерево и монтирует новое. Например, смена `<div>` на `<section>` над редактором сбрасывает состояние редактора, а `<Editor key={note.id} />` намеренно создаёт новый черновик при смене заметки.
- **Перестановка в списке.** Стабильный `key` позволяет сопоставить строки среди детей одного родителя. Одинаковый ключ под другим родителем сам по себе состояние не переносит.

В реализации массив детей сначала сравнивается последовательно. Когда сопоставление в текущей позиции перестаёт подходить, React может собрать оставшихся старых детей в карту по ключу или индексу. Найденный ребёнок подходящего типа переиспользуется, новые и перемещаемые дети отмечаются для commit, оставшиеся старые — для удаления. Сопоставление решает, **кто есть кто**, а реальная перестановка DOM происходит позже. Этот общий ход виден и в коде версий 16–19. [Правила сохранения состояния](https://react.dev/learn/preserving-and-resetting-state) · [Сопоставление детей в React 16.8](https://github.com/react/react/blob/v16.8.0/packages/react-reconciler/src/ReactChildFiber.js#L733) · [Сопоставление детей в React 19.3](https://github.com/react/react/blob/v19.3.1/packages/react-reconciler/src/ReactChildFiber.js#L1177)

### Почему ключ по индексу переносит черновик

Запусти пример с `<ReorderNotes />`. Впиши черновик в первую строку и включи обратный порядок. Черновик останется у той же заметки, хотя она окажется на другом месте. Повтори с `<ReorderNotes keyByIndex />`. В этом варианте React узнаёт строки по позициям, и черновик останется в первой строке под другим заголовком.

```jsx
import React, { useState } from 'react';

const notes = [
  { id: 'a', title: 'План' },
  { id: 'b', title: 'Идеи' },
];

function DraftRow({ note }) {
  const [draft, setDraft] = useState('');

  return (
    <li>
      <label>
        {note.title}
        <input value={draft} onChange={event => setDraft(event.target.value)} />
      </label>
    </li>
  );
}

function ReorderNotes({ keyByIndex = false }) {
  const [reversed, setReversed] = useState(false);
  const orderedNotes = reversed ? [...notes].reverse() : notes;

  return (
    <>
      <button
        type="button"
        aria-pressed={reversed}
        onClick={() => setReversed(value => !value)}
      >
        Обратный порядок
      </button>
      <ul>
        {orderedNotes.map((note, index) => (
          <DraftRow key={keyByIndex ? index : note.id} note={note} />
        ))}
      </ul>
    </>
  );
}
```

Этот же принцип объясняет, почему случайный ключ сбрасывает состояние на каждом рендере. Для списка с сортировкой, вставкой или удалением используй идентификатор записи. [Подробный конспект о reconciliation](react-reconciliation.md) · [Ключи в списках](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)

### Что хранить в состоянии

Храни то, что пользователь или приложение действительно меняет. Например, у списка заметок меняется выбранный фильтр. Количество видимых заметок можно вычислить из списка и фильтра при рендере. Если складывать его в отдельный `useState` и обновлять через `useEffect`, за одно изменение фильтра получится лишний рендер и два значения придётся синхронизировать.

```jsx
import React, { useState } from 'react';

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

Если новый state зависит от предыдущего, передай setter функцию. Например, два вызова `setCount(count + 1)` в одном обработчике прочитают одинаковый `count`. Два вызова `setCount(value => value + 1)` применятся по очереди и увеличат счётчик на два. Это работает и когда React объединяет обновления из одного обработчика в один рендер. [Состояние как снимок](https://react.dev/learn/state-as-a-snapshot) · [Что можно вычислить при рендере](https://react.dev/learn/you-might-not-need-an-effect)

### Когда нужен эффект

Используй `useEffect`, когда компонент должен синхронизироваться с внешним миром. Таймер должен запуститься, пока компонент отображается, и остановиться после его ухода. А запрос для сохранения заметки относится к действию пользователя и может запускаться из обработчика отправки формы.

```jsx
import React, { useEffect, useState } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds(value => value + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return <p>Прошло секунд: {seconds}</p>;
}
```

После удаления компонента React вызывает очистку таймера. Для подписки действует то же правило. Укажи зависимости, которые определяют, **к чему** подписываешься, и верни отписку из эффекта. [Синхронизация с помощью эффектов](https://react.dev/learn/synchronizing-with-effects)

В 16.14 появилась поддержка автоматического JSX-трансформа. С ним в файле с одним JSX импорт объекта `React` можно опустить. Именованные импорты хуков по-прежнему нужны. [Новый JSX-трансформ](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html)

## React 17 — корни, события и подготовка планировщика

### Что поменялось внутри Fiber

В 16.8 в Fiber хранилось поле `expirationTime` для учёта запланированной работы. В исходниках React 17 уже есть `lanes` и `childLanes`: битовые маски, которыми React отмечает группы ожидающих обновлений в самом узле и в его потомках. Это позволяет различать группы работы при обходе дерева. В примере с заметками правило сопоставления по ключу и типу даёт тот же результат. Стабильные API для пометки менее срочных обновлений появились в React 18. [Fiber в 16.8](https://github.com/react/react/blob/v16.8.0/packages/react-reconciler/src/ReactFiber.js#L251) · [Fiber в 17.0](https://github.com/react/react/blob/v17.0.2/packages/react-reconciler/src/ReactFiber.old.js#L152) · [Сопоставление детей в 17.0](https://github.com/react/react/blob/v17.0.2/packages/react-reconciler/src/ReactChildFiber.old.js#L771)

### Что меняется после смены дерева

React 17 перенёс делегирование событий с `document` на контейнеры отдельных корней. Вложенные приложения на разных версиях React стало проще изолировать. React DOM перестал переиспользовать объекты событий, поэтому `event.persist()` больше не нужен. Если асинхронному обработчику важно значение поля **на момент события**, прочитай `event.currentTarget.value` до `await`.

При размонтировании очистка обычного `useEffect` стала асинхронной. React также выполняет очистки прежних обычных эффектов перед запуском новых. Если при смене `key` удалён старый редактор, его `ref.current` к моменту очистки уже может стать `null`. При подключении виджета сохрани его экземпляр в локальной переменной эффекта, а при очистке вызови метод отключения на сохранённом экземпляре. [Изменения событий и очистки эффектов в React 17](https://legacy.reactjs.org/blog/2020/08/10/react-v17-rc.html#effect-cleanup-timing)

## React 18 — группировка, прерываемый рендер и гидратация

### Render, commit и отрисовка браузером

Fiber разделяет подготовку UI и применение изменений к DOM. В React 18 это различие особенно важно: начатую подготовку React может прервать, а пользователь продолжит видеть результат предыдущего commit.

1. **Обновление.** Вызов setter ставит изменение в очередь. Пока обработчик выполняется, его переменные содержат снимок того рендера, в котором он был создан.
2. **Render.** React вызывает компоненты и вычисляет следующий UI. При сравнении деревьев (reconciliation) он учитывает типы элементов, их позиции и `key`. Например, одинаковый тип и ключ позволяют React сохранить состояние карточки при перестановке в списке.
3. **Commit.** React применяет нужные изменения к DOM и обновляет refs. Если расчёт дал ту же разметку, DOM может остаться прежним. Измерение, которое должно повлиять на кадр до его показа, можно сделать в `useLayoutEffect`.
4. **Отрисовка браузером.** Браузер показывает кадр. Обычный `useEffect` выполняется после commit, как правило после показа кадра для обновлений, не вызванных взаимодействием. Подписки и таймеры размещай в эффектах. [Render и commit](https://react.dev/learn/render-and-commit) · [Сохранение состояния](https://react.dev/learn/preserving-and-resetting-state) · [Время запуска эффектов](https://react.dev/reference/react/useEffect#caveats)

Для клиентской страницы `createRoot(container).render(<App />)` создаёт современный корень. Если сервер уже прислал HTML, используй `hydrateRoot(container, <App />)` для его гидратации. [Клиентские корни и гидратация](https://react.dev/blog/2022/03/29/react-v18#new-client-and-server-rendering-apis)

### Группировка обновлений

В React 16.8 обновления внутри одного React-обработчика обычно уже группировались. С корнем `createRoot` React 18 распространил группировку на таймеры, промисы и нативные обработчики. В примере оба обновления внутри одного таймера попадают в один commit, поэтому пользователь видит новое число и подпись вместе.

```jsx
import { useState } from 'react';

function BatchExample() {
  const [count, setCount] = useState(0);
  const [highlighted, setHighlighted] = useState(false);

  function updateLater() {
    setTimeout(() => {
      setCount(value => value + 1);
      setHighlighted(value => !value);
    }, 100);
  }

  return (
    <>
      <button type="button" onClick={updateLater}>Обновить</button>
      <p>{count} · {highlighted ? 'Выделено' : 'Обычный вид'}</p>
    </>
  );
}
```

Сразу после setter код всё ещё находится в прежнем обработчике. Для действия, зависящего от уже обновлённого DOM, выбирай момент после commit. Для редких интеграций, которым нужно синхронное применение обновления до конца колбэка, есть `flushSync`. [Автоматическая группировка](https://react.dev/blog/2022/03/08/react-18-upgrade-guide#automatic-batching) · [`flushSync`](https://react.dev/reference/react-dom/flushSync)

### Приоритеты и прерываемый рендер

С `startTransition` и `useTransition` приложение может помечать менее срочные обновления. Во время конкурентного рендера React может уступить главный поток между частями работы, продолжить обход позже или отбросить устаревший результат. Правило сопоставления детей остаётся тем же: меняются порядок и время, в которые React продвигается по дереву. Во время commit React применяет к DOM нужные изменения из завершённого рендера.

Например, при быстром вводе React может начать готовить результаты для `ре`, уступить место обновлению поля и затем построить список для `реакт`. Первый расчёт может вообще не дойти до commit. Поэтому тело компонента должно чисто вычислять JSX. Видимый побочный эффект вроде записи в хранилище запускай из обработчика или эффекта. `startTransition` сразу вызывает переданный колбэк и меняет приоритет запланированных обновлений. Долгий синхронный цикл в самом колбэке всё равно занимает главный поток. [Конкурентный рендер в React 18](https://react.dev/blog/2022/03/29/react-v18#what-is-concurrent-react) · [`startTransition`](https://react.dev/reference/react/startTransition) · [Сопоставление детей в React 18](https://github.com/react/react/blob/v18.3.1/packages/react-reconciler/src/ReactChildFiber.new.js#L744)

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

### Что видно у Suspense и при гидратации

С React 18 `StrictMode` на уровне корня дополнительно проверяет эффекты последовательностью «запуск → очистка → запуск» при первом монтировании в разработке. Если в примере с таймером остаются два интервала, значит очистка не отменяет первый. Это проверка жизненного цикла эффектов, и она позволяет заранее поймать проблемы при скрытии и повторном показе дерева. [Strict Mode](https://react.dev/reference/react/StrictMode)

Когда ребёнок при первом рендере приостанавливается в новой границе `Suspense`, React 18 может показать заглушку, дождаться данных и заново подготовить поддерево. Эффекты впервые показываемых компонентов стартуют, когда готовое поддерево получит свой commit. Если уже показанная часть скрывается из-за повторного ожидания, React очищает её эффекты `useLayoutEffect` и создаёт их снова при показе. При переходе через `startTransition` React может сохранить видимое содержимое, пока готовится обновление. [Изменения Suspense в React 18](https://react.dev/blog/2022/03/08/react-18-upgrade-guide#other-breaking-changes) · [Повторное ожидание и transitions](https://react.dev/reference/react/Suspense#preventing-already-revealed-content-from-hiding)

Потоковый SSR позволяет прислать оболочку и заглушки, а готовый HTML отдельных границ дослать позже. Во время выборочной гидратации React подключает обработчики по границам и может повысить приоритет области, с которой взаимодействует пользователь. Гидратация сопоставляет клиентское дерево с **уже существующим серверным DOM**. Например, при несовпадении текста React 18 может перейти к клиентскому рендеру ближайшей границы `Suspense`, а без неё — корня. [Выборочная гидратация](https://github.com/reactwg/react-18/discussions/37) · [`hydrateRoot`](https://react.dev/reference/react-dom/client/hydrateRoot)

### Подписаться на значение вне React

Браузер хранит признак подключения к сети и сообщает об изменениях событиями `online` и `offline`. Через `useSyncExternalStore` компонент читает это значение напрямую. `subscribe` говорит React, когда перечитать снимок, и возвращает функцию отписки.

```jsx
import { useSyncExternalStore } from 'react';

function subscribe(notify) {
  window.addEventListener('online', notify);
  window.addEventListener('offline', notify);
  return () => {
    window.removeEventListener('online', notify);
    window.removeEventListener('offline', notify);
  };
}

function getSnapshot() {
  return navigator.onLine;
}

function getServerSnapshot() {
  return null;
}

function ConnectionStatus() {
  const online = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (online === null) return <p role="status">Статус сети пока неизвестен</p>;
  return <p role="status">{online ? 'Браузер в сети' : 'Браузер вне сети'}</p>;
}
```

Сервер и первый клиентский рендер при гидратации используют один снимок `null`. Затем React считывает значение браузера. `navigator.onLine` годится как подсказка о подключении. Ошибку запроса к конкретному серверу всё равно обрабатывай отдельно. Если снимок хранилища — объект, возвращай ту же ссылку до изменения данных. [`useSyncExternalStore`](https://react.dev/reference/react/useSyncExternalStore) · [Ограничения `navigator.onLine`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine)

## React 19 — границы Suspense, скрытые деревья и переходы

### React 19.0: что теперь происходит раньше при ожидании

React 19 может применить заглушку границы `Suspense`, как только один ребёнок приостанавливается, а затем запланировать дополнительный рендер соседей, чтобы всё равно запустить их ленивые загрузки. Раньше React обычно сначала обходил этих соседей, а потом применял заглушку. Это различие в порядке render и commit. Когда React показывает содержимое, типы и ключи по-прежнему отвечают за идентичность элементов.

Например, внутри одной границы есть `<Notes />`, который ждёт данных, и `<Sidebar />`, который грузится через `lazy`. В React 19 заглушка может появиться раньше, а загрузка боковой панели начнётся во время дополнительного прохода. Если заметки и панель могут появляться независимо, дай им отдельные границы. [Изменения Suspense в React 19](https://react.dev/blog/2024/04/25/react-19-upgrade-guide#improvements-to-suspense)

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

Используй ref для фокуса, измерений и сторонних виджетов. Данные, от которых зависит JSX, храни в state. Для значения, нужного целому поддереву, остаётся `useContext`. Современная короткая запись провайдера — `<ThemeContext value={theme}>`. [Ref как проп](https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop) · [Контекст](https://react.dev/reference/react/createContext)

### React 19.1: отладка и порядок гидратации

В 19.1 улучшили планирование гидратации, в частности уменьшили число лишних клиентских рендеров. В режиме разработки появился `captureOwnerStack`. Он помогает найти компонент, **создавший элемент**: если родитель передал кнопку через `children`, этот стек дополняет дерево, в котором кнопка в итоге отрисовалась. [Релиз React 19.1](https://github.com/react/react/releases/tag/v19.1.0) · [`captureOwnerStack`](https://react.dev/reference/react/captureOwnerStack)

### Когда черновик сохраняется, а когда сбрасывается

В React 19.2 появился `<Activity>`. В примере нажатие «Редактор» меняет его режим. Введи черновик, скрой панель и раскрой её снова.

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

При `<Activity mode="hidden">` React скрывает DOM и очищает эффекты, а черновик сохраняется. При `visible && <Editor />` прежнее поддерево исчезает из результата reconciliation, и при повторном показе черновик создаётся заново. Если пользователь переключает **саму заметку**, `<Editor key={note.id} />` даёт редактору новую идентичность при смене ID. [Сохранение и сброс состояния](https://react.dev/learn/preserving-and-resetting-state) · [`Activity`](https://react.dev/reference/react/Activity)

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

В 19.2 React также получил частичный пререндеринг с продолжением и дорожки React в панели Performance. Дорожка Scheduler показывает приоритеты обновлений, а Components — работу компонентов и эффектов. Для диагностики это позволяет отличить долгий render от задержки на других этапах. [Частичный пререндеринг в React 19.2](https://react.dev/blog/2025/10/01/react-19-2#partial-pre-rendering) · [React Performance Tracks](https://react.dev/reference/dev-tools/react-performance-tracks)

### Анимировать смену содержимого

В React 19.3 стабилизировали `<ViewTransition>`. Представь карточку заметки с кнопкой «Показать подробности». При обычном обновлении дополнительный абзац появляется сразу и карточка скачком меняет высоту. С `<ViewTransition>` браузер плавно переходит от вида карточки до клика к виду после клика. Так легче увидеть, что раскрылась та же заметка.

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

Для общего визуального перехода React может сопоставить две границы `ViewTransition` по `name`, например миниатюру в списке и изображение на странице заметки. `name` связывает снимки браузера для анимации. Сохранение состояния всё так же зависит от идентичности компонентов в дереве. Когда нужен фокус или доступ к группе DOM-узлов, в 19.3 можно передать `ref` явному `<Fragment>` и обойтись без дополнительной DOM-обёртки. [Анимация общего элемента](https://react.dev/reference/react/ViewTransition#animating-a-shared-element) · [Refs для фрагментов](https://react.dev/reference/react/Fragment)

## Изменения в процессе рендера и в движке

| Версия | Как смотреть на изменение |
| --- | --- |
| React 16 | Fiber и базовые правила идентичности. Тип и ключ среди соседей определяют, сохранится ли состояние. |
| React 17 | Внутренние `lanes` и более независимые корни. В браузере заметны изменения делегирования событий и времени очистки эффектов. |
| React 18 | React группирует больше обновлений, может прервать несрочный render, а серверный HTML гидратируется по границам. |
| React 19 | Меняется момент показа заглушки, появляется управление скрытым поддеревом и анимация между состояниями DOM. |

## Новые хуки

| Хук | С версии | Когда использовать |
| --- | --- | --- |
| `useId()` | 18 | Связать `label` и поле через `htmlFor` и `id` или поле и подсказку через `aria-describedby`. Для `key` в списке бери ID из данных. |
| `useTransition()` | 18 | Пометить своё обновление как менее срочное и получить `isPending`. Например, при переключении тяжёлой вкладки оставить текущий экран доступным, пока готовится следующий. |
| `useDeferredValue(value)` | 18 | Дать тяжёлому поддереву предыдущую версию значения, пока React готовит новый результат. Подходит для списка, который зависит от быстро меняющегося поля ввода. |
| `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)` | 18 | Читать текущее состояние внешнего хранилища или браузерного API и подписаться на его изменения. |
| `useInsertionEffect(setup, deps)` | 18 | Вставлять стили из библиотеки CSS-in-JS до запуска эффектов, которые измеряют разметку. В прикладном компоненте для подписок обычно нужен `useEffect`, для синхронного измерения DOM — `useLayoutEffect`. |
| `useActionState(action, initialState)` | 19 | Хранить результат асинхронного действия, например сообщение после сохранения заметки, и узнать, выполняется ли оно сейчас. |
| `useFormStatus()` из `react-dom` | 19 | Узнать статус ближайшей родительской формы из дочернего компонента. Например, отключить кнопку, пока форма отправляется. |
| `useOptimistic(value, updateFn?)` | 19 | Временно показать ожидаемый результат действия, например сразу отметить запись как избранную. Подтверждённое состояние обнови после успешного ответа. |
| `useEffectEvent(callback)` | 19.2 | Читать актуальные props и state в колбэке, который вызывается из эффекта. Например, использовать текущий язык в уведомлении без переподписки на комнату. |

Если ты вызываешь setter для тяжёлого обновления, выбирай `useTransition`. Если получаешь значение как prop или используешь его одновременно в срочной и отложенной части интерфейса, подойдёт `useDeferredValue`. Оба варианта есть в [примере отзывчивого поиска](#тяжёлый-список-рядом-с-полем-ввода). Действия форм разобраны в [примере сохранения заметки](#сохранить-заметку-и-обработать-отказ).

В React 19 `useTransition` также отслеживает ожидание асинхронного действия. Если setter после `await` тоже должен запустить отложенный рендер, оберни его в отдельный `startTransition`. [Асинхронные действия и обновления после `await`](https://react.dev/reference/react/useTransition#react-doesnt-treat-my-state-update-after-await-as-a-transition)

В React 19 также появился `use(resource)`. Он читает контекст или результат промиса в рендере. Для `use` допустимы вызовы в условиях и циклах внутри компонента или хука. Пока промис ожидает, нужная часть экрана может показать заглушку через `Suspense`. [Пример с загрузкой заметок](#показать-заглушку-пока-данные-загружаются) · [Справочник хуков React](https://react.dev/reference/react/hooks) · [API `use`](https://react.dev/reference/react/use)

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
