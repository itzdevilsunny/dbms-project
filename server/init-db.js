require('dotenv').config();
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

async function run() {
    try {
        console.log("Connecting to Supabase PostgreSQL database...");
        const sql = fs.readFileSync(path.join(__dirname, 'schema.sql')).toString();
        // Execute SQL script
        await pool.query(sql);
        console.log("Database schema created and sample data seeded perfectly!");
    } catch(err) {
        console.error("Failed to seed database: ", err);
    } finally {
        pool.end();
    }
}
run();
