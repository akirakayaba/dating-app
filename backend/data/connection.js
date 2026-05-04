import mysql from "mysql2/promise";
import dotenv from 'dotenv';
dotenv.config();

const pool = await mysql.createPool({
  host     : "auth-db910.hstgr.io",
  user     : "u209062360_syncup",
  password : '2*TAB8=Px',
  database : 'u209062360_syncup',
  // host     : process.env.DB_HOST,
  // user     : process.env.DB_USER,
  // password : process.env.DB_PASSWORD,
  // database : process.env.DB_NAME,
  waitForConnection : true,
  connectionLimit   : 10,
  queueLimit        : 0
});
console.log("Connected to DB successfully!");

export default pool;