
const mysql = require("mysql2");
const fs = require("fs");

const dbHost = process.env.DB_HOST || "localhost";

let sslConfig;

if (dbHost !== "localhost" && dbHost !== "127.0.0.1") {
    const caValue = process.env.DB_SSL_CA;

    if (!caValue) {
        throw new Error("DB_SSL_CA environment variable is missing");
    }

    const ca = fs.existsSync(caValue)
        ? fs.readFileSync(caValue, "utf8")
        : caValue.replace(/\\n/g, "\n");

    sslConfig = {
        ca,
        rejectUnauthorized: true
    };
}

const db = mysql.createConnection({
    host: dbHost,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "metrolink_db",
    ssl: sslConfig,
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
