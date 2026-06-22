import Category from "../models/category.model";

export default class CategoryService {
    
    public async createCategory(name: string) {
    try {
      const existing = await Category.findOne({ name });
      if (existing) return { status: 400, message: "Category already exists!!" };

      const category = new Category({ name });
      await category.save();
      return { status: 200, message: "Category Created Successfully", category };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }

  public async getAllCategories() {
    try {
      const categories = await Category.find().sort({ name: 1 });
      return { status: 200, categories };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }

  public async deleteCategory(id: string) {
    try {
      await Category.findByIdAndDelete(id);
      return { status: 200, message: "Category Deleted!!" };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
}
}