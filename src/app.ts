import express, { Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import bodyParser from "body-parser";
import { createServer } from "http";

import dns from "dns";
import orderRouter from "./routes/order.route";
import productRouter from "./routes/product.route";
import categoryRouter from "./routes/category.route";
import { DataBase } from "./DB/database";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
const httpServer = createServer(app);

const port = Number(process.env.PORT) || 7070;
const VERSION = "v1";

/* -----------------------------
   🔥 PRODUCTION SAFE CORS SETUP
------------------------------*/

const allowedOrigins = [
  "http://localhost:3000",
  "https://shikshapay.cloud",
  "https://www.shikshapay.cloud",
  "http://192.168.31.151:9000",
];

// Handle preflight properly
app.options(
  "*",
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

DataBase()

/* -----------------------------
   BODY PARSERS
------------------------------*/
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

/* -----------------------------
   PUBLIC ROUTE
------------------------------*/

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    status: 200,
    message: "working fine!!",
  });
});

/* -----------------------------
   WEBHOOK RAW BODY
------------------------------*/
// app.use(
//   "/api/webhooks",
//   express.raw({ type: "application/json" }),
//   (req, _res, next) => {
//     if (Buffer.isBuffer(req.body)) {
//       req.body = JSON.parse(req.body.toString());
//     }
//     next();
//   }
// );

/* -----------------------------
   API ROUTES
------------------------------*/
app.use(`/api/${VERSION}/order`, orderRouter);
app.use(`/api/${VERSION}/product`, productRouter);
app.use(`/api/${VERSION}/category`, categoryRouter);

/* -----------------------------
   RAZORPAY INSTANCE
------------------------------*/
// export const myRazorpayInstance = new Razorpay({
//   key_id: process.env.RAZORPAY_API_KEY_Live!,
//   key_secret: process.env.RAZORPAY_API_SECRET_Live!,
// });

/* -----------------------------
   START SERVER
------------------------------*/
httpServer.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});

export default app;
