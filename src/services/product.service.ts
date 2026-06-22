import Product from "../models/product.model";


export default class ProductService{

    // --- Product Sub-Services ---
  public async createProduct(data: any) {
    try {
      const product = new Product(data);
      await product.save();
      return { status: 200, message: "Product Created!!", product };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }

  public async getAllProducts() {
    try {
      const products = await Product.find().sort({ createdAt: -1 });
      return { status: 200, products };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }

  public async updateProduct(id: string, data: any) {
    try {
      const updatedProduct = await Product.findByIdAndUpdate(id, data, { new: true });
      return { status: 200, message: "Product Updated!!", product: updatedProduct };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }

  public async updateStockQuantity(id: string, newInventory: number) {
    try {
      const updatedProduct = await Product.findByIdAndUpdate(
        id,
        { inventory: Math.max(0, newInventory) },
        { new: true }
      );
      return { status: 200, message: "Stock Inventory Levels Adjusted!!", product: updatedProduct };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }

  public async deleteProduct(id: string) {
    try {
      await Product.findByIdAndDelete(id);
      return { status: 200, message: "Product Cleaned from Database!!" };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }
}