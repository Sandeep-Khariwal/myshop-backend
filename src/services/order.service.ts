import Order from "../models/order.model";
import Product from "../models/product.model";


export default class OrderService {
    // --- Order Sub-Services ---
  public async getAllOrders() {
    try {
      const orders = await Order.find().sort({ createdAt: -1 });
      return { status: 200, orders };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }

  public async getDashboardAnalytics() {
    try {
      const totalProducts = await Product.countDocuments();
      const productsData = await Product.find();
      
      const totalUnitsOnHand = productsData.reduce((acc:number, p:any) => acc + p.inventory, 0);
      const lowStockCount = productsData.filter((p:any) => p.inventory > 0 && p.inventory <= 5).length;
      const outOfStockCount = productsData.filter((p:any) => p.inventory === 0).length;

      const orders = await Order.find();
      const revenue = orders
        .filter(o => o.status === "Fulfilled")
        .reduce((acc:number, o:any) => acc + o.total, 0);

      return {
        status: 200,
        analytics: {
          totalRevenue: revenue,
          totalSalesCount: orders.length,
          totalProducts,
          totalUnitsOnHand,
          lowStockCount,
          outOfStockCount
        }
      };
    } catch (error: any) {
      return { status: 500, message: error.message };
    }
  }
}