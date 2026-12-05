<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Пример useDocumentTitle](#пример-usedocumenttitle)
- [Граница ответственности](#граница-ответственности)

<!-- END contents -->

# Пользовательские хуки

Пользовательский хук (custom hook) — функция с именем `use…`, которая вызывает хуки React и переиспользует логику. У каждого вызова собственное состояние. Для совместного состояния нужны общий родитель, контекст или внешний стор.

## Пример useDocumentTitle

```jsx
import { useEffect } from 'react';

function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => { document.title = previousTitle; };
  }, [title]);
}

export function OrderPage({ orderId }) {
  useDocumentTitle(`Заказ ${orderId}`);
  return <h1>Заказ {orderId}</h1>;
}
```

Хук подходит для одного активного владельца заголовка страницы. В React 19 компонент также может вернуть `<title>` в JSX, а React перенесёт его в `<head>`. В приложении с роутером или серверным рендерингом обычно используют API метаданных выбранного фреймворка.

## Граница ответственности

Называйте хук по его назначению. `useSubscription(source)` выражает цель и позволяет описать смену источника и очистку, тогда как абстракция `useMount(callback)` скрывает зависимости эффекта. Если функция пользуется только синтаксисом JavaScript, достаточно обычной функции.

[Правила хуков](react-hooks.md) · [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
