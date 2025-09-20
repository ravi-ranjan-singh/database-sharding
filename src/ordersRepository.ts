import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

class OrdersRepository {
  cityToShardMap: { [key: string]: Pool } = {};

  // city to database url is store in env variable here but it can be even store in database
  constructor() {
    this.cityToShardMap["delhi"] = new Pool({ connectionString: process.env.DATABASE_URL_DELHI });
    this.cityToShardMap["mumbai"] = new Pool({ connectionString: process.env.DATABASE_URL_MUMBAI });
    this.cityToShardMap["bengaluru"] = new Pool({ connectionString: process.env.DATABASE_URL_BENGALURU });
    this.cityToShardMap["default"] = new Pool({ connectionString: process.env.DATABASE_URL });
  }

  async getAllOrders(city: string) {
    let db = this.cityToShardMap["default"];
    if (city && this.cityToShardMap[city]) {
      db = this.cityToShardMap[city];
    }
    const orders = await db.query("select * from orders");
    return {
      records: orders.rows,
      totalRecords: orders.rowCount,
    };
  }
}

export default new OrdersRepository();
