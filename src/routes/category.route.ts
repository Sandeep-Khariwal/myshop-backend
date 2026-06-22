import express from "express";
import {
  CreateCategory,
  GetAllCategories,
  DeleteCategory
} from "../controller/category.controller";

const categoryRouter = express.Router();

// Categories Endpoints
categoryRouter.post("/categories", CreateCategory);
categoryRouter.get("/categories", GetAllCategories);
categoryRouter.delete("/categories/:id", DeleteCategory);

export default categoryRouter