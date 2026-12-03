const express = require("express");

const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Temporary database
let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Tablet", price: 15000 },
];

// ===============================
// 1. CREATE - POST
// ===============================

app.post("/products", (req, res) => {
  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({
      message: "Name and price are required",
    });
  }

  const newProduct = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    name,
    price,
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created successfully",
    product: newProduct,
  });
});

// ===============================
// 2. READ - GET ALL PRODUCTS
// ===============================

app.get("/products", (req, res) => {
  res.status(200).json(products);
});

// ===============================
// 3. READ - GET PRODUCT BY ID
// ===============================

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json(product);
});

// ===============================
// 4. UPDATE - PUT
// ===============================

app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const { name, price } = req.body;

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  if (!name || price === undefined) {
    return res.status(400).json({
      message: "Name and price are required",
    });
  }

  product.name = name;
  product.price = price;

  res.status(200).json({
    message: "Product updated successfully",
    product,
  });
});

// ===============================
// 5. UPDATE - PATCH
// ===============================

app.patch("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  const { name, price } = req.body;

  if (name !== undefined) {
    product.name = name;
  }

  if (price !== undefined) {
    product.price = price;
  }

  res.status(200).json({
    message: "Product partially updated",
    product,
  });
});

// ===============================
// 6. DELETE - DELETE
// ===============================

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  const deletedProduct = products.splice(productIndex, 1);

  res.status(200).json({
    message: "Product deleted successfully",
    product: deletedProduct[0],
  });
});

// ===============================
// START SERVER
// ===============================

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
