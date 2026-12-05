<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Пример вычисления](#пример-вычисления)
- [Где хранить значения](#где-хранить-значения)

<!-- END contents -->

# Хук useMemo

`useMemo(calculate, dependencies)` может повторно использовать результат чистого вычисления. React сравнивает каждую зависимость через `Object.is`.

## Пример вычисления

```jsx
import { useMemo } from 'react';

export function Catalog({ products, category }) {
  const visible = useMemo(
    () => products.filter(product => product.category === category),
    [products, category],
  );
  return <ul>{visible.map(product => <li key={product.id}>{product.name}</li>)}</ul>;
}
```

`useMemo` полезен для измеримо дорогих вычислений или когда стабильный результат помогает оптимизировать дочерний компонент через `memo`. Если родитель каждый раз создаёт новый массив `products`, кэш будет пропускаться. Включайте все реактивные зависимости.

## Где хранить значения

Корректность должна сохраняться даже при сбросе кэша React. Для данных интерфейса подходит [`useState`](react-useState.md), для изменяемого значения вне рендера — [`useRef`](react-useRef.md). React Compiler может генерировать мемоизацию при сборке, если проект его подключил. В проекте без компилятора решение о ручной мемоизации принимают по профилированию.

[useMemo в документации React](https://react.dev/reference/react/useMemo)
