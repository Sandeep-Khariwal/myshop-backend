import express from "express";
import {
  GetAllOrders,
  GetAnalytics
} from "../controller/order.controller";

const orderRouter = express.Router();

// Analytics Context
orderRouter.get("/analytics", GetAnalytics);

// Orders Endpoint
orderRouter.get("/orders", GetAllOrders);

export default orderRouter;