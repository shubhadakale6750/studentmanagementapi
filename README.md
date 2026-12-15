Student Management API

Project Description

This project is a Student Management REST API developed using Node.js, Express.js, and SQLite database.

It allows users to add, view, update, and delete student records.

Technologies Used

- Node.js
- Express.js
- SQLite3
- CORS
- Postman
- JavaScript

Installation

1. Install Node.js.
2. Open the project folder in VS Code.
3. Install required packages:

npm install

4. Start the server:

node server.js

Server URL: http://localhost:3000

API Endpoints

Method| Endpoint| Description
GET| /| Check API status
POST| /students| Add a student
GET| /students| View all students
GET| /students/:id| View student by ID
PUT| /students/:id| Update student
DELETE| /students/:id| Delete student

Database

SQLite database is used to store student information.

Student fields:

- ID
- Name
- Email
- Course
- Age

API Testing

All API endpoints were tested successfully using Postman.

Conclusion

The Student Management API successfully performs CRUD operations: Create, Read, Update, and Delete.