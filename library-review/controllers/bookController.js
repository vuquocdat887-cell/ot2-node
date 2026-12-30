import * as books from "../bookService.js";

function list(req, res) {
  const q = req.query.q;
  if (q === undefined) return res.json(books.listBooks());
  if (typeof q !== "string") {
    return res.status(400).json({ error: "q phải là chuỗi" });
  }

  const keyword = q.trim().toLowerCase();
  const result = books
    .listBooks()
    .filter((book) => book.title.toLowerCase().includes(keyword));
  res.json(result);
}

function detail(req, res) {
  const book = books.findBookById(req.params.id);
  if (!book) {
    return res.status(404).json({ error: "Không tìm thấy sách" });
  }
  res.json(book);
}

function create(req, res) {
  const book = books.createBook(req.body.title);
  res.status(201).json(book);
}

function update(req, res) {
  const book = books.updateBook(req.params.id, req.body.title);
  if (!book) {
    return res.status(404).json({ error: "Không tìm thấy sách" });
  }
  res.json(book);
}

export { list, detail, create, update };
