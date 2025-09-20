import { Request, Response } from "express";
import orderRepository from "./ordersRepository";

export async function getAllOrders(req: Request, res: Response) {
  const city = req.query.city;
  console.log(city, req.params);
  if (!city || !(typeof city == "string")) {
    return res.status(400).json({
      message: "city parameter is required and must be string",
    });
  }
  try {
    const orders = await orderRepository.getAllOrders(city.toLowerCase());
    return res.status(200).json({
      data: orders,
      message: "orders fetched successfully",
    });
  } catch (error) {
    console.log("Something went wrong", error);
    return res.status(500).json({
      error: "Something went wrong",
    });
  }
}
