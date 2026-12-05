<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Чтение темы](#чтение-темы)

<!-- END contents -->

# Хук useContext

`useContext(Context)` читает текущее значение [контекста](react-context.md) и подписывает компонент на его изменения. Провайдер, возвращаемый самим компонентом, влияет на его потомков. При чтении React ищет провайдер выше вызывающего компонента.

## Чтение темы

```jsx
import { useContext } from 'react';
import { ThemeContext } from './theme.jsx';

export function Panel({ children }) {
  const theme = useContext(ThemeContext);
  return <section data-theme={theme}>{children}</section>;
}
```

Здесь `theme.jsx` содержит `ThemeContext` из главы о контексте. Если разные потребители читают части часто меняющегося значения, можно разделить его на несколько контекстов. Например, контекст `dispatch` может иметь стабильную ссылку независимо от контекста состояния. `memo` не блокирует обновление контекста, который компонент читает.

[useContext в документации React](https://react.dev/reference/react/useContext)
