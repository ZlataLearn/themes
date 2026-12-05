<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Доступ к DOM](#доступ-к-dom)
- [Передача ref компоненту](#передача-ref-компоненту)

<!-- END contents -->

# Хук useRef

`useRef(initialValue)` даёт объект `{ current }`, который сохраняет идентичность между рендерами. Изменение `current` не запрашивает рендер. Для данных, от которых зависит JSX, используйте состояние.

## Доступ к DOM

```jsx
import { useRef } from 'react';

export function Search() {
  const inputRef = useRef(null);
  return (
    <>
      <label>Поиск <input ref={inputRef} /></label>
      <button onClick={() => inputRef.current?.focus()}>Перейти к поиску</button>
    </>
  );
}
```

React присваивает узел в `current` на стадии commit и сбрасывает ссылку при удалении узла. В рендере избегайте чтения и записи ref, кроме предсказуемой однократной инициализации. DOM-операции обычно выполняются в обработчике или эффекте.

## Передача ref компоненту

В React 19 функция-компонент может получить `ref` через props и передать его дальше. В React 18 для такого публичного API используют `forwardRef`. С `useImperativeHandle` можно вернуть только нужные клиенту методы, например `focus`.

[useRef в документации React](https://react.dev/reference/react/useRef) · [Управление DOM через refs](https://react.dev/learn/manipulating-the-dom-with-refs)
