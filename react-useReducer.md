<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Несколько действий для одного состояния](#несколько-действий-для-одного-состояния)

<!-- END contents -->

# Хук useReducer

`useReducer(reducer, initialState)` возвращает текущее состояние и функцию `dispatch`. Редьюсер (reducer) получает предыдущее состояние и действие (action), затем вычисляет новое состояние. Он должен быть чистым.

## Несколько действий для одного состояния

```jsx
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'changed': return { ...state, query: action.query };
    case 'reset': return { query: '' };
    default: throw new Error(`Unknown action: ${action.type}`);
  }
}

export function Search() {
  const [state, dispatch] = useReducer(reducer, { query: '' });
  return (
    <>
      <label>Поиск <input value={state.query} onChange={event =>
        dispatch({ type: 'changed', query: event.target.value })
      } /></label>
      <button onClick={() => dispatch({ type: 'reset' })}>Очистить</button>
    </>
  );
}
```

У `dispatch` стабильная ссылка. Третий аргумент `useReducer` может быть функцией инициализации для сложного начального состояния. Для одиночного простого значения обычно хватает [`useState`](react-useState.md). Редьюсер `useReducer` получает состояние приложения и должен создавать копии изменяемой части. Черновики Immer автоматически доступны в `createSlice` из Redux Toolkit.

[useReducer в документации React](https://react.dev/reference/react/useReducer)
