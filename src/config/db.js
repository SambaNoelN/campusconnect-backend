const {pool} = require("pg");
const { connectionString } = require("pg/lib/defaults");
require("dotenv").config();


 const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
 });

 module.exports = pool;