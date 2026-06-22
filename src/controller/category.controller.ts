import { Request, Response } from "express";
import CategoryService from "../services/category.service";
const categoryService = new CategoryService()

export const CreateCategory = async (req: Request, res: Response) => {
  const { name } = req.body;
  const response = await categoryService.createCategory(name);
  res.status(response.status).json(response);
};

export const GetAllCategories = async (req: Request, res: Response) => {
  const response = await categoryService.getAllCategories();
  res.status(response.status).json(response);
};

export const DeleteCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const response = await categoryService.deleteCategory(id);
  res.status(response.status).json(response);
};