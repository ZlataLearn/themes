<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Один источник данных для двух компонентов](#один-источник-данных-для-двух-компонентов)

<!-- END contents -->

# Подъём состояния в React

Если два компонента должны согласованно показывать или изменять одни данные, перенесите состояние к ближайшему общему родителю. Он передаёт значения и обработчики через props.

## Один источник данных для двух компонентов

```jsx
import { useState } from 'react';

function SearchInput({ query, onChange }) {
  return <label>Поиск <input value={query} onChange={event => onChange(event.target.value)} /></label>;
}

export function Catalog({ products }) {
  const [query, setQuery] = useState('');
  const filtered = products.filter(product => product.name.includes(query));

  return (
    <>
      <SearchInput query={query} onChange={setQuery} />
      <p>Найдено: {filtered.length}</p>
      <ul>{filtered.map(product => <li key={product.id}>{product.name}</li>)}</ul>
    </>
  );
}
```

Результат фильтрации вычисляется из `products` и `query` во время рендера. Отдельное состояние результатов потребовало бы синхронизации и могло бы устареть. Если данные нужны глубоко в одной ветке, рассмотрите [контекст](react-context.md). Данные, которые должны переживать перезагрузку или разделяться ссылкой, часто удобнее хранить в URL.

[Управляемые поля](react-controllable.md) · [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
