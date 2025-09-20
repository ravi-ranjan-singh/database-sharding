import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { getAllOrders } from "./orderController";

dotenv.config();

const port = process.env.PORT || 3000;
const app = express();

app.get("/health", (_req: Request, res: Response) => {
  return res.status(200).json({
    status: "green",
    message: "server is running",
  });
});
app.get("/orders", getAllOrders);

app.listen(port, () => console.log(`server started on port ${port}`));
