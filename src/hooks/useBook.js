import { useEffect, useState } from 'react';
import { getBook } from '../services/bookStore';

// status: 'loading' | 'ready' | 'missing' | 'error'
export function useBook(id, uid) {
  const [state, setState] = useState({ status: 'loading', book: null });

  useEffect(() => {
    let alive = true;
    setState({ status: 'loading', book: null });
    getBook(id, uid)
      .then((book) => alive && setState({ status: book ? 'ready' : 'missing', book }))
      .catch(() => alive && setState({ status: 'error', book: null }));
    return () => {
      alive = false;
    };
  }, [id, uid]);

  return state;
}
