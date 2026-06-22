import { Request, Response } from "express";
import OrderService from "../services/order.service";
const orderService = new OrderService()

// --- Orders & Analytics Methods ---
export const GetAllOrders = async (req: Request, res: Response) => {
  const response = await orderService.getAllOrders();
  res.status(response.status).json(response);
};

export const GetAnalytics = async (req: Request, res: Response) => {
  const response = await orderService.getDashboardAnalytics();
  res.status(response.status).json(response);
};