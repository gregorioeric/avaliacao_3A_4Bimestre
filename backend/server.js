import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import customerRouter from "./src/routers/customer.route.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT_SERVER || 3002;

app.use("/api/customers", customerRouter);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
