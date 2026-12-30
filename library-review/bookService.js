import { v4 as uuidv4 } from "uuid";

const books = [
  { id: 1, title: "Node.js cơ bản" },
  { id: 2, title: "Express thực hành" },
];

function listBooks() {
  return books;
}

function findBookById(id) {
  return books.find((book) => book.id === id);
}

function createBook(title) {
  const book = { id: uuidv4(), title };
  books.push(book);
  return book;
}

function updateBook(id, title) {
  const book = findBookById(id);
  if (!book) return null;
  book.title = title;
  return book;
}

export { listBooks, findBookById, createBook, updateBook };



