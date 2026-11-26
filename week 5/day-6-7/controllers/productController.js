let products = require("../data/products");

// GET ALL PRODUCTS
exports.getAllProducts = (req, res) => {
  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
};

// OPTIONAL ADD-ON 1: SEARCH PRODUCTS BY NAME
exports.searchProducts = (req, res) => {
  const nameQuery = (req.query.name || "").trim().toLowerCase();
  if (!nameQuery) {
    return res.status(400).json({ message: "Please provide a search query (?name=...)" });
  }

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(nameQuery)
  );

  res.status(200).json({
    success: true,
    count: filtered.length,
    data: filtered,
  });
};

// GET PRODUCT BY ID
exports.getProductById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};

// ADD PRODUCT (includes Optional Add-On 2: positive price validation)
exports.addProduct = (req, res) => {
  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  if (typeof price !== "number" || price <= 0) {
    return res.status(400).json({ message: "Price must be positive" });
  }

  const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  const newProduct = {
    id: nextId,
    name: name.trim(),
    price,
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product added successfully",
    data: newProduct,
  });
};

// UPDATE PRODUCT
exports.updateProduct = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price } = req.body;

  if (price !== undefined && (typeof price !== "number" || price <= 0)) {
    return res.status(400).json({ message: "Price must be positive" });
  }

  product.name = name ? name.trim() : product.name;
  product.price = price !== undefined ? price : product.price;

  res.status(200).json({
    message: "Product updated successfully",
    data: product,
  });
};

// DELETE PRODUCT
exports.deleteProduct = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(productIndex, 1);

  res.status(200).json({
    message: "Product deleted successfully",
  });
};
