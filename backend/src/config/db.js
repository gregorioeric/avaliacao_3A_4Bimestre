import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const conn = mysql.createPool({
  host: process.env.HOST_DB,
  port: process.env.PORT_DB,
  user: process.env.USER_DB,
  password: process.env.PASSWORD_DB,
  database: process.env.DATABASE_DB,
});

export default conn;
