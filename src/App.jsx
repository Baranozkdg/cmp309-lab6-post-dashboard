import { useEffect, useReducer, useState } from 'react';
import { fetchPosts } from './api/postsApi.js';
import { initialState, postsReducer } from './reducer/postsReducer.js';
import FilterForm from './components/FilterForm.jsx';
import PostList from './components/PostList.jsx';

export default function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadPosts() {
      dispatch({ type: 'FETCH_START' });

      try {
        const posts = await fetchPosts(controller.signal);
        if (active) {
          dispatch({ type: 'FETCH_SUCCESS', payload: posts });
        }
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        if (active) {
          dispatch({
            type: 'FETCH_ERROR',
            payload: error.message || 'Something went wrong while loading posts.',
          });
        }
      }
    }

    loadPosts();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const normalizedFilter = filter.trim().toLowerCase();
  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(normalizedFilter)
  );

  return (
    <main className="app">
      <header className="app-header">
        <h1>Post Dashboard</h1>
        <p>Posts are fetched once from jsonplaceholder.typicode.com with the Fetch API.</p>
      </header>

      <FilterForm filter={filter} onFilterChange={setFilter} />

      {state.loading && <p className="state loading">Loading posts...</p>}

      {state.error && (
        <p className="state error" role="alert">
          {state.error}
        </p>
      )}

      {!state.loading && !state.error && state.posts.length === 0 && (
        <p className="state empty">No posts found.</p>
      )}

      {!state.loading && !state.error && state.posts.length > 0 && (
        <>
          <p className="count">
            Showing {filteredPosts.length} of {state.posts.length} posts
          </p>
          {filteredPosts.length === 0 ? (
            <p className="state empty">No posts match your filter.</p>
          ) : (
            <PostList posts={filteredPosts} />
          )}
        </>
      )}
    </main>
  );
}
