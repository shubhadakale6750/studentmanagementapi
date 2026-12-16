const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Student Management API is running!"
    });
});
// Test route
app.get("/test", (req, res) => {
    res.send("Test route working!");
});

// 1. CREATE student
app.post("/students", (req, res) => {
    const { name, email, course, age } = req.body;

    if (!name || !email || !course || age === undefined ||
        !Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            error: "Please provide valid name, email, course and age."
        });
    }

    const sql = `
        INSERT INTO students (name, email, course, age)
        VALUES (?, ?, ?, ?)
    `;

    db.run(sql, [name, email, course, age], function(err) {
        if (err) {
            if (err.message.includes("UNIQUE")) {
                return res.status(409).json({
                    error: "Email already exists."
                });
            }

            return res.status(500).json({
                error: "Failed to add student."
            });
        }

        res.status(201).json({
            message: "Student added successfully!",
            studentId: this.lastID
        });
    });
});

// 2. READ all students
app.get("/students", (req, res) => {
    db.all("SELECT * FROM students", [], (err, rows) => {
        if (err) {
            return res.status(500).json({
                error: "Failed to fetch students."
            });
        }

        res.json(rows);
    });
});

// 3. READ student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid student ID."
        });
    }

    db.get("SELECT * FROM students WHERE id = ?", [id], (err, row) => {
        if (err) {
            return res.status(500).json({
                error: "Failed to fetch student."
            });
        }

        if (!row) {
            return res.status(404).json({
                error: "Student not found."
            });
        }

        res.json(row);
    });
});

// 4. UPDATE student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, email, course, age } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid student ID."
        });
    }

    if (!name || !email || !course || age === undefined ||
        !Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            error: "Please provide valid student details."
        });
    }

    const sql = `
        UPDATE students
        SET name = ?, email = ?, course = ?, age = ?
        WHERE id = ?
    `;

    db.run(sql, [name, email, course, age, id], function(err) {
        if (err) {
            if (err.message.includes("UNIQUE")) {
                return res.status(409).json({
                    error: "Email already exists."
                });
            }

            return res.status(500).json({
                error: "Failed to update student."
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                error: "Student not found."
            });
        }

        res.json({
            message: "Student updated successfully!"
        });
    });
});

// 5. DELETE student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid student ID."
        });
    }

    db.run("DELETE FROM students WHERE id = ?", [id], function(err) {
        if (err) {
            return res.status(500).json({
                error: "Failed to delete student."
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                error: "Student not found."
            });
        }

        res.json({
            message: "Student deleted successfully!"
        });
    });
});

// Start server
module.exports = app;

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        error: "Internal server error."
    });
});
// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
