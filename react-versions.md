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
- [React 19 — изменения по версиям](#react-19--изменения-по-версиям)
  - [React 19.0 — Actions, refs и React DOM](#react-190--actions-refs-и-react-dom)
  - [React 19.1 — отладка и изменения React DOM](#react-191--отладка-и-изменения-react-dom)
  - [React 19.2 — скрытые деревья, эффекты и профилирование](#react-192--скрытые-деревья-эффекты-и-профилирование)
  - [React 19.3 — переходы, refs на фрагментах и Trusted Types](#react-193--переходы-refs-на-фрагментах-и-trusted-types)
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

## React 19 — изменения по версиям

### React 19.0 — Actions, refs и React DOM

- **Actions.** `startTransition` стал принимать асинхронные функции, а `useTransition` учитывает время их выполнения в `isPending`. В `<form action>` и `formAction` теперь можно передавать функцию. При отправке React передаёт ей `FormData` и после успешного завершения сбрасывает неуправляемые поля.
- **Состояние действий.** `useActionState` хранит результат действия и признак ожидания. `useFormStatus` сообщает статус родительской формы. `useOptimistic` временно показывает ожидаемое состояние до завершения действия, затем UI снова опирается на подтверждённое значение.
- **Чтение ресурсов.** `use(resource)` читает контекст или результат промиса в рендере. Его можно вызывать в условиях и циклах внутри компонента или хука. Пока промис ожидает, содержимое ближайшей границы `Suspense` может уступить место заглушке. Отклонённый промис обрабатывает граница ошибок.
- **Порядок работы `Suspense`.** React может показать заглушку сразу после приостановки одного дочернего компонента. Остальные дочерние ветки обходятся отдельно, чтобы запустить их ленивые загрузки. В React 18 React сначала обходил эти ветки, а затем показывал заглушку.
- **Refs и контекст.** Функциональные компоненты получают `ref` через props. Callback ref может вернуть функцию очистки, которую React вызовет при отключении ref. Объект контекста можно использовать как провайдер напрямую, в форме `<ThemeContext value={theme}>`.
- **Метаданные и ресурсы.** React DOM переносит поддерживаемые `<title>`, `<meta>` и `<link>` из дерева компонентов в `<head>`. Появились управление порядком таблиц стилей через `precedence`, дедупликация асинхронных скриптов и функции `prefetchDNS`, `preconnect`, `preload` и `preinit`. Custom Elements получили поддержку присваивания props существующим DOM-свойствам.
- **Удалённые API.** React 19 удалил `ReactDOM.render`, `unmountComponentAtNode`, `findDOMNode`, строковые refs и встроенные проверки через `propTypes`. У функциональных компонентов убрали поддержку `defaultProps`.

[Анонс React 19](https://react.dev/blog/2024/12/05/react-19) · [Изменения совместимости и Suspense](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)

### React 19.1 — отладка и изменения React DOM

- **Стек владельцев.** `captureOwnerStack()` в режиме разработки показывает, какие компоненты создали текущий элемент. Стек компонентов описывает положение элемента в отрисованном дереве, а стек владельцев показывает, откуда он пришёл.
- **ID и события.** `useId` начал возвращать идентификаторы, которые можно использовать в CSS-селекторах без экранирования двоеточий. Для `<dialog>` React добавил поддержку событий `beforetoggle` и `toggle`.
- **Повторный рендер и тестовый API.** React поднял приоритет границ `Suspense`, которые рендерятся на клиенте, и уменьшил число временных объектов при повторных попытках рендера. `act` перестал по ошибке экспортироваться из production-сборки.

[Примечания к React 19.1](https://github.com/react/react/releases/tag/v19.1.0) · [`captureOwnerStack`](https://react.dev/reference/react/captureOwnerStack)

### React 19.2 — скрытые деревья, эффекты и профилирование

- **`<Activity>`.** Новая граница сохраняет локальное состояние при скрытии поддерева. Скрытые компоненты продолжают получать обновления с меньшим приоритетом, а их эффекты очищаются. При возврате в режим `visible` React показывает сохранённое состояние и снова запускает эффекты.
- **`useEffectEvent`.** Хук отделяет от эффекта колбэк, который читает актуальные props и state. Изменения этих значений сами по себе не перезапускают эффект через этот колбэк. Колбэк связан с эффектами того же компонента.
- **React Performance Tracks.** В панели Performance появились дорожки React. Scheduler показывает приоритеты обновлений и работу планировщика, Components — рендер компонентов и выполнение эффектов.
- **Формат `useId`.** Стандартный префикс снова изменился, теперь используется форма `_r_`. Получаемые идентификаторы совместимы с `view-transition-name` и именами XML 1.0. Формат идентификатора относится к реализации React.

[Анонс React 19.2](https://react.dev/blog/2025/10/01/react-19-2) · [React Performance Tracks](https://react.dev/reference/dev-tools/react-performance-tracks)

### React 19.3 — переходы, refs на фрагментах и Trusted Types

- **`<ViewTransition>`.** Компонент стал стабильным. React координирует браузерную анимацию между снимками DOM до и после обновления. Переход может активироваться при обновлении, помеченном как Transition, при изменении отложенного значения или при появлении содержимого `Suspense`. Тип перехода, заданный через `addTransitionType`, позволяет различать анимации. Имя общей анимации связывает снимки. Идентичность компонентов и их состояние определяет reconciliation.
- **Refs для `<Fragment>`.** Ref на явном фрагменте теперь возвращает `FragmentInstance`. Он даёт доступ к операциям над группой DOM-элементов, в том числе к фокусу, событиям, измерениям и наблюдению, без добавления общего DOM-контейнера.
- **Trusted Types.** React DOM поддерживает передачу типизированных значений Trusted Types в поддерживаемые DOM API с сохранением их типа.

[Анонс React 19.3](https://react.dev/blog/2026/09/09/react-19-3) · [`ViewTransition`](https://react.dev/reference/react/ViewTransition) · [`Fragment`](https://react.dev/reference/react/Fragment)

## Изменения в процессе рендера и в движке

| Версия | Что изменилось |
| --- | --- |
| React 16 | Появился Fiber. В 16.8 функциональные компоненты получили состояние и эффекты через хуки. React сопоставляет дочерние элементы по типу и ключу или позиции. |
| React 17 | Внутри Fiber появились `lanes` для учёта групп работы. Делегирование событий перенесли на контейнеры отдельных корней, а очистку обычных эффектов при размонтировании сделали асинхронной. |
| React 18 | Новый корень расширил автоматическую группировку обновлений. Transition открыл доступ к прерываемому рендеру для менее срочной работы. |
| React 19 | Изменился порядок показа заглушки `Suspense`. Появились границы `Activity` с сохранением состояния и `ViewTransition` для анимации между состояниями DOM. |

## Новые хуки

| Хук | С версии | Что добавилось |
| --- | --- | --- |
| `useId()` | 18 | Генерация идентификаторов для связей между DOM-элементами. В 19.1 и 19.2 изменился формат этих идентификаторов. |
| `useTransition()` | 18 | Пометка менее срочных обновлений и флаг `isPending`. В 19 флаг также отслеживает выполнение асинхронного действия. |
| `useDeferredValue(value)` | 18 | Отложенная версия значения, которую React может обновлять прерываемым рендером. В 19 добавили необязательный `initialValue` для первого рендера. |
| `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)` | 18 | Подписка на внешний источник данных и чтение его согласованного снимка. |
| `useInsertionEffect(setup, deps)` | 18 | Вставка стилей CSS-in-JS до запуска эффектов измерения разметки. |
| `useActionState(action, initialState)` | 19 | Состояние результата действия и флаг его выполнения. |
| `useFormStatus()` из `react-dom` | 19 | Доступ к статусу ближайшей родительской формы. |
| `useOptimistic(value, updateFn?)` | 19 | Временное значение состояния, которое React показывает, пока выполняется действие. |
| `useEffectEvent(callback)` | 19.2 | Колбэк для эффектов, который читает актуальные значения props и state. |

[Новые хуки React 18](https://react.dev/blog/2022/03/29/react-v18#new-hooks) · [Справочник хуков React](https://react.dev/reference/react/hooks) · [Асинхронные действия и обновления после `await`](https://react.dev/reference/react/useTransition#react-doesnt-treat-my-state-update-after-await-as-a-transition)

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
| [19.0.0](https://react.dev/blog/2024/12/05/react-19) | 05.12.2024 | Actions форм, оптимистичное состояние, `use` и `ref` как проп. |
| [19.1.0](https://github.com/react/react/releases/tag/v19.1.0) | 28.03.2025 | `captureOwnerStack` для поиска компонента, создавшего элемент. |
| [19.2.0](https://react.dev/blog/2025/10/01/react-19-2) | 01.10.2025 | `<Activity>`, `useEffectEvent` и React Performance Tracks. |
| [19.3.0](https://react.dev/blog/2026/09/09/react-19-3) | 09.09.2026 | `<ViewTransition>` и refs на фрагментах. |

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
