
const mysql = require("mysql2");
const fs = require("fs");

const dbHost = process.env.DB_HOST || "localhost";

const db = mysql.createConnection({
    host: dbHost,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "metrolink_db",

    ssl: dbHost === "localhost" || dbHost === "127.0.0.1"
        ? undefined
        : {
            ca: fs.readFileSync(process.env.DB_SSL_CA, "utf8"),
            rejectUnauthorized: true
        },

    connectTimeout: 20000
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("TiDB Cloud Connected Successfully!");
    }
});

module.exports = db;
