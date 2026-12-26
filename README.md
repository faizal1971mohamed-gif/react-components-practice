# React Components Practice

Five reusable React components, built with Vite.

| Component | What it shows |
|-----------|---------------|
| `Header`  | Props: `title`, `tags`, `activeTag`, `onSelect`. Filter buttons rendered with `map()`. |
| `Card`    | Props: `title`, `description`, `tag`. State: its own like counter. |
| `Button`  | Props: `variant`, `type`, `disabled`, `onClick`. Used by Card and Form. |
| `Form`    | Props: `tags`, `onAdd`. State: controlled inputs and error message. |
| `Footer`  | Props: `name`, `links`. Links rendered with `map()`. |

`App.jsx` holds the shared state (the card list and the active filter) and renders cards dynamically.

## Run it
```bash
npm install
npm run dev
```
Open the address shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
```

## Live demo
https://faizal1971mohamed-gif.github.io/react-components-practice/
