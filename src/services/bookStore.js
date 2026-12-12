// Firestore 접근은 이 파일에서만 한다.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { app } from '../firebase';

const db = getFirestore(app);
const books = collection(db, 'books');

export const COLORS = ['#3F5A4B', '#2F3E5C', '#8B4A2B', '#6B3E52', '#4D6B66', '#A5693F'];
export const MAX_LINE = 60;

// createdAt(Timestamp | null)을 밀리초로 바꾼다. 저장 직후엔 null일 수 있다.
const millis = (b) => (b.createdAt?.toMillis ? b.createdAt.toMillis() : Date.now());

const toBook = (snap) => ({ id: snap.id, ...snap.data() });

function clean({ title, author, rating, line, cardColor }) {
  const r = Math.min(5, Math.max(1, Math.round(Number(rating)) || 1));
  return {
    title: String(title).trim(),
    author: String(author || '').trim(),
    rating: r,
    line: String(line || '').trim().slice(0, MAX_LINE),
    cardColor: cardColor || COLORS[0],
  };
}

// 내 책 목록, 최신순
export async function listBooks(uid) {
  const snap = await getDocs(query(books, where('uid', '==', uid)));
  return snap.docs.map(toBook).sort((a, b) => millis(b) - millis(a));
}

// 남의 책이면 null
export async function getBook(id, uid) {
  const snap = await getDoc(doc(db, 'books', id));
  if (!snap.exists()) return null;
  const book = toBook(snap);
  return book.uid === uid ? book : null;
}

export async function addBook(uid, input) {
  const ref = await addDoc(books, { ...clean(input), uid, createdAt: serverTimestamp() });
  return ref.id;
}

export async function updateBook(id, input) {
  await updateDoc(doc(db, 'books', id), clean(input));
}

export async function deleteBook(id) {
  await deleteDoc(doc(db, 'books', id));
}
