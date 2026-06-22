import { model, Schema, Document } from "mongoose";

export interface IOrder extends Document {
  orderId: string;
  customer: string;
  total: number;
  status: "Fulfilled" | "Unfulfilled" | "Restocked" | "Cancelled";
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  orderId: {
    type: String,
    required: true,
    unique: true,
  },
  customer: {
    type: String,
    required: true,
    trim: true,
  },
  total: {
    type: Number,
    required: true,
    min: 0,
  },
  status: {
    type: String,
    required: true,
    enum: ["Fulfilled", "Unfulfilled", "Restocked", "Cancelled"],
    default: "Unfulfilled",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default model<IOrder>("Order", OrderSchema);