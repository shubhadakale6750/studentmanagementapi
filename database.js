const sqlite3 = require("sqlite3").verbose();

// Create database
const db = new sqlite3.Database("./students.db", (err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("Connected to SQLite database successfully!");
    }
});

// Create students table
db.run(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        course TEXT NOT NULL,
        age INTEGER NOT NULL
    )
`);

module.exports = db;
