# Lab 6 — React Post Dashboard

**Student:** Baran Ozakdag (230408039@st.biruni.edu.tr)

## File organization

```
lab6/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   ├── api/
│   │   └── postsApi.js          fetchPosts(signal) using the Fetch API only
│   ├── reducer/
│   │   └── postsReducer.js      Pure reducer with FETCH_START / FETCH_SUCCESS / FETCH_ERROR
│   └── components/
│       ├── FilterForm.jsx       Controlled title filter input
│       ├── PostList.jsx         Pure list renderer using .map() and key={post.id}
│       └── Post.jsx             Presentational post card
└── README.md
```

## How to run

```bash
npm install
npm run dev
# open http://localhost:5173
```

## How it works

- **API layer:** `postsApi.fetchPosts(signal)` fetches `https://jsonplaceholder.typicode.com/posts`,
  throws a readable error for non-OK responses, and contains no React imports or JSX.
- **Reducer:** the async state lives in one `useReducer` object
  `{ posts: [], loading: false, error: null }`. Each action returns a new object; the reducer has
  no side effects and never mutates state.
- **App:** `useEffect` runs once on mount and dispatches `FETCH_START` before awaiting
  `fetchPosts(controller.signal)`. It dispatches `FETCH_SUCCESS` with the posts or `FETCH_ERROR`
  with a readable message. Cleanup sets an `active` flag to false and aborts the request with an
  `AbortController`, so an unmounted component never receives a late dispatch.
- **States:** the UI renders `Loading posts...`, the error message, `No posts found.` when the
  loaded array is empty, and a separate message when the filter matches nothing.
- **Derived filtering:** only the filter input text is kept in `useState`; `filteredPosts` is
  computed from `state.posts` and the filter during render. Filtered results are never stored in
  state and no effect is used for filtering.

## Restrictions respected

No external data libraries, no Context, no Redux/Zustand, no custom hooks, no Suspense, no
third-party UI libraries. Only functional components, `useState`, `useEffect`, `useReducer`,
controlled inputs, immutable updates, Fetch API and conditional rendering.

## Challenges

1. **Cleanup without leaks.** Without an abort, a slow response could arrive after the component
   unmounts. Combining `AbortController` with an `active` flag keeps both the network request and
   the dispatch under control.
2. **Pure reducer.** All async work stays in `useEffect`; the reducer only maps actions to new
   state objects.
3. **Derived filter state.** It was tempting to store the filtered array in state, but computing
   it during render avoided stale results and an extra effect.
4. **Abort errors.** An aborted fetch rejects with `AbortError`; ignoring that specific error
   prevents the cleanup from showing a fake error message to the user.
