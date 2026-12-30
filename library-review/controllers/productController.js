import * as products from "../productService.js";

function list(req, res) {
  res.json(products.listProducts());
}

function detail(req, res) {
  const product = products.findProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

function create(req, res) {
  const { name, price } = req.body || {};

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Tên sản phẩm là bắt buộc" });
  }
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: "Giá phải là số lớn hơn 0" });
  }

  const product = products.createProduct(name.trim(), price);
  res.status(201).json(product);
}

export { list, detail, create };
