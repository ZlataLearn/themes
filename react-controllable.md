<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Управляемое поле](#управляемое-поле)
- [Неуправляемое поле](#неуправляемое-поле)

<!-- END contents -->

# Управляемые и неуправляемые компоненты

Управляемое поле получает текущее значение от React. При изменении оно сообщает новое значение обработчику. У неуправляемого нативного поля текущее значение хранит DOM. Родитель может передать начальное значение и прочитать результат при отправке формы.

## Управляемое поле

```jsx
import { useState } from 'react';

export function SearchField() {
  const [query, setQuery] = useState('');
  return <label>Поиск <input value={query} onChange={event => setQuery(event.target.value)} /></label>;
}
```

Для текста используйте `value` и синхронное обновление в `onChange`, для чекбокса — `checked` и `event.target.checked`. Управляемое текстовое поле инициализируйте строкой, например `''`. Переход между `undefined` и строкой во время жизни одного поля меняет режим и вызывает предупреждение React.

## Неуправляемое поле

```jsx
export function SearchForm({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSearch(data.get('query'));
  }
  return (
    <form onSubmit={handleSubmit}>
      <label>Поиск <input name="query" defaultValue="чай" /></label>
      <button>Искать</button>
    </form>
  );
}
```

`defaultValue` и `defaultChecked` задают начальное значение. Для сброса всей формы подходят возможности DOM или новый `key`, если нужно также переинициализировать дерево React. Свои компоненты могут одновременно принимать один управляемый параметр и хранить другое локальное состояние.

[Подъём состояния](react-lifting-state-up.md) · [input в документации React](https://react.dev/reference/react-dom/components/input)
