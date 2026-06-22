import express from "express";
import {
  CreateProduct,
  GetAllProducts,
  UpdateProduct,
  UpdateStock,
  DeleteProduct
} from "../controller/product.controller";
import { upload } from "../aws/aws.config";

const productRouter = express.Router();

// Products & Stock Endpoints
productRouter.post("/products", CreateProduct);
productRouter.get("/products", GetAllProducts);
productRouter.put("/products/:id", UpdateProduct);
productRouter.patch("/products/:id/stock", UpdateStock);
productRouter.delete("/products/:id", DeleteProduct);

productRouter.put("/uploadPhoto", upload.single("studentPhoto") , DeleteProduct);

export default productRouter;