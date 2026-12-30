import { v4 as uuidv4 } from "uuid";

const products = [
  { id: "1", name: "Chuột", price: 150000 },
  { id: "2", name: "Bàn phím", price: 350000 },
];

function createProduct(name, price) {
  const product = { id: uuidv4(), name, price };
  products.push(product);
  return product;
}

function listProducts() {
  return products;
}

function findProductById(id) {
  return products.find((product) => product.id === id);
}

export { listProducts, findProductById, createProduct };

