require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoutes = require("./src/routes/authRoutes");
const swaggerUi = require("swagger-ui-express");
const connectDB = require("./src/config/db");

let swaggerDocument = {};
try {
  swaggerDocument = require("./swagger-output.json");
} catch (error) {
  console.error("Error loading swagger.json:", error);
}

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/transactions", require("./src/routes/transactionRoutes"));
app.use("/api/wallet", require("./src/routes/walletRoutes"));
app.use(express.urlencoded({ extended: true }));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
connectDB();
const port = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send("phone pe server is running");
});
app.use("/api/auth", authRoutes);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log("swagger-ui available at http://localhost:" + port + "/api-docs");
});
