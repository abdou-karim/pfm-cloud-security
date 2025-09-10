import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import pkg from "pg";

const { Pool } = pkg;
const app = express();

app.use(helmet());
app.use(express.json({ limit: "100kb" }));
app.use(morgan("combined"));

const pool = new Pool({
    host: process.env.DB_HOST || "db",
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || "app",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "appdb",
    ssl: false
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/users", async (req, res) => {
    try {
        const { rows } = await pool.query("SELECT id, name FROM users ORDER BY id");
        res.json(rows);
    } catch (e) {
        res.status(500).json({ error: "db_error" });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API listening on ${port}`));
