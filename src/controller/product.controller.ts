import { Request, Response } from "express";
import ProductService from "../services/product.service";
import { uploadMediaFile } from "../aws/aws.config";

const productService = new ProductService();
// --- Product Methods ---
export const CreateProduct = async (req: Request, res: Response) => {
  const response = await productService.createProduct(req.body);
  res.status(response.status).json(response);
};

export const GetAllProducts = async (req: Request, res: Response) => {
  const response = await productService.getAllProducts();
  res.status(response.status).json(response);
};

export const UpdateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const response = await productService.updateProduct(id, req.body);
  res.status(response.status).json(response);
};

export const UpdateStock = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { inventory } = req.body;
  const response = await productService.updateStockQuantity(id, inventory);
  res.status(response.status).json(response);
};

export const DeleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const response = await productService.deleteProduct(id);
  res.status(response.status).json(response);
};

export const UploadProductPhoto = async (req: Request, res: Response) => {
  try {
    const file: any = (req as any).file as Express.Multer.File | undefined;

    if (!file) {
      res.status(400).json({
        status: 400,
        message: "Student photo file is required (field: 'photo')",
      });
    }

    // =========================
    // UPLOAD TO AWS S3
    // =========================

    const uploadedFile = await uploadMediaFile(file);

    res.status(200).json({
      status: 200,
      message: "Student photo uploaded successfully",

      url: uploadedFile.url,
      key: uploadedFile.key,
    });
  } catch (error: any) {
    console.error("❌ Error uploading student photo:", error);

    res.status(500).json({
      status: 500,
      message: error.message || "Failed to upload student photo",
    });
  }
};
