import express from "express";;
import products from './routes/products.js';

const app = express();

app.use(express.json());

const PORT = 3000;

app.use("/api/products", products);

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});