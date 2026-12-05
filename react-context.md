<!-- START contents -->
[К оглавлению курса](README.md)

**Содержание**

- [Провайдер](#провайдер)

<!-- END contents -->

# Контекст React

Контекст (context) позволяет передавать данные через дерево компонентов. Потребитель читает значение ближайшего провайдера этого контекста над ним. Аргумент `createContext(defaultValue)` используется при отсутствии провайдера.

## Провайдер

С React 19 можно рендерить `<ThemeContext value={theme}>`. В React 18 и более ранних версиях используется `<ThemeContext.Provider value={theme}>`.

```jsx
import { createContext } from 'react';

export const ThemeContext = createContext('light');

export function ThemeProvider({ children }) {
  return <ThemeContext value="dark">{children}</ThemeContext>;
}
```

При изменении `value` по `Object.is` компоненты, читающие этот контекст, получают новое значение. Провайдер с `value={undefined}` передаст именно `undefined`. Контекст удобно использовать для темы, языка или зависимостей приложения. Порядок обновления данных задаёт провайдер и его состояние. Для кэширования API и подписок на отдельные части стора см. [Redux Toolkit и RTK Query](redux.md).

[useContext](react-useContext.md) · [createContext в документации React](https://react.dev/reference/react/createContext)
