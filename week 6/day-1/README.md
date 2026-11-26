# Week 6 Day 1 — Introduction to Databases & MongoDB

Complete MongoDB Shell (`mongosh`), MongoDB Compass JSON datasets, Node.js driver automation script, and short internship assignment report covering all Day-1 hands-on tasks:

1. **Task 1 (`ATLAS_COMPASS_SETUP.md`)**: Step-by-step guide to creating a MongoDB Atlas free cluster, configuring database user credentials, allowing IP access (`0.0.0.0/0`), and connecting via MongoDB Compass.
2. **Task 2 & Task 3 (`scripts/task2-3-students-crud.js` & `data/students.json`)**: Ready-to-run `mongosh` / MongoDB Compass Shell commands and importable JSON documents to insert Nikita (`{ name: "Nikita", age: 20, course: "Full Stack" }`), query `{ course: "Full Stack" }`, and run full Create, Read, Update, and Delete operations on the `students` collection.
3. **University Programs CRUD Assignment (`scripts/university-programs-crud.js` & `data/university_programs.json`)**: Complete 5-step script (`University_Programs` DB & collection, `insertOne`, `insertMany` across `IT_CS`, `Management`, and `Agriculture`, `find`/`findOne`, `updateOne`/`updateMany`, and `deleteOne`/`deleteMany`).
4. **Automated Node.js Runner (`run-crud-node.js`)**: Optional Node.js script using the official `mongodb` driver to run all CRUD tasks against your Atlas or local MongoDB URI.
5. **Internship Assignment Report (`ASSIGNMENT_REPORT.md`)**: Ready-to-submit short report template documenting SQL vs NoSQL, JSON vs BSON, and all executed CRUD operations.

## How to Run
### Option A: MongoDB Compass / `mongosh`
Open MongoDB Compass, connect to your cluster, open the built-in **MONGOSH** tab at the bottom, and paste commands from `scripts/task2-3-students-crud.js` and `scripts/university-programs-crud.js` (or import `data/*.json` directly via Compass **Add Data → Import JSON**).

### Option B: Run via Node.js
```bash
npm install
cp .env.example .env
# Add your MongoDB Atlas or local URI in .env
npm start
```
