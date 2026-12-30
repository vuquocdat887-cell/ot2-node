import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import productRoutes from "./routes/productRoutes.js"
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";

const app = express();
app.use(express.json());
app.use("/books", bookRoutes);
app.use("/products", productRoutes);
app.use("/students", studentRoutes);
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});
app.use("/courses", courseRoutes);

app.listen(3000, () => {
  console.log("Server đang nghe ở cổng 3000");
});
