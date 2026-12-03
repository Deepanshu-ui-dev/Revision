const express = require("express");

const app= express();

const timestampmid= (req, res,next)=>{
    const time=new Date().toISOString;

    console.log(`${time} from ${req.method} to ${req.url}`);
    next();
};

app.use(timestampmid);

app.get("/", (req, res) => {
  res.send("Home Page");
});

const products = [
  {
    id: 1,
    labels: "Product 1",
  },
  {
    id: 2,
    labels: "Product 2",
  },
  {
    id: 3,
    labels: "Product 3",
  },
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const productId = parseInt(req.params.id);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.json(product);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

