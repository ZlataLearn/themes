<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Стабильный обработчик для дочернего компонента](#стабильный-обработчик-для-дочернего-компонента)

<!-- END contents -->

# Хук useCallback

`useCallback(callback, dependencies)` позволяет React вернуть ранее сохранённую ссылку на функцию, пока зависимости равны по `Object.is`. Сам хук колбек не вызывает.

## Стабильный обработчик для дочернего компонента

```jsx
import { memo, useCallback, useState } from 'react';

const AddButton = memo(function AddButton({ onAdd }) {
  return <button onClick={onAdd}>Добавить</button>;
});

export function Cart() {
  const [count, setCount] = useState(0);
  const add = useCallback(() => setCount(previous => previous + 1), []);
  return <><AddButton onAdd={add} /><p>{count}</p></>;
}
```

Функциональное обновление получает актуальное предыдущее значение, поэтому колбек не читает `count` из замыкания. Если колбек читает `props` или `state`, добавляйте их в зависимости, чтобы избежать устаревших значений. Обычные обработчики можно объявлять прямо в компоненте, пока стабильность ссылки не нужна вызывающему коду.

[`useMemo`](react-useMemo.md) · [useCallback в документации React](https://react.dev/reference/react/useCallback)
