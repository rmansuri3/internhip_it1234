# Internship Assignment Report — Week 6 Day 1
**Topic:** Introduction to Databases & MongoDB CRUD Operations  
**Institution:** Dr. C. V. Raman University, Khandwa (M.P.)

---

## 1. Key Concepts Summary
* **SQL vs. NoSQL:** SQL databases (MySQL, PostgreSQL) organize data into fixed-schema relational tables (rows and columns), whereas NoSQL databases like MongoDB store flexible, schema-less JSON/BSON documents inside collections.
* **JSON vs. BSON:** JSON is human-readable text used in APIs, while BSON (Binary JSON) is MongoDB's internal binary storage format supporting faster traversal and additional types such as `ObjectId` and `Date`.

## 2. Operations Performed in MongoDB Compass / Shell
1. **Cluster & Compass Setup (Task 1):** Configured a MongoDB Atlas cluster with database user authentication, enabled network access (`0.0.0.0/0`), and connected via MongoDB Compass.
2. **Students Collection CRUD (Tasks 2 & 3):**
   * **Insert:** Inserted `{ name: "Nikita", age: 20, course: "Full Stack" }` and additional student records (`Rahul`, `Sara`, `Ajay`).
   * **Query:** Filtered documents using `{ course: "Full Stack" }` and `{ name: "Rahul" }`.
   * **Update:** Updated Rahul's age to `25` using `$set` and tagged students under `23` with `status: "junior"`.
   * **Delete:** Removed `Sara` via `deleteOne` and records with `age > 24` via `deleteMany`.
3. **University_Programs Collection CRUD:**
   * Created database and collection `University_Programs`.
   * Inserted 15 program documents across `IT_CS`, `Management`, and `Agriculture` using `insertOne` and `insertMany`.
   * Executed `find()`, `findOne({ Fee: "10000" })`, and department filters (`{ Department: "IT_CS" }`).
   * Updated DCA fee (`12000`) and IT_CS fees (`75000`) via `updateOne` and `updateMany`.
   * Deleted `DCA` (`deleteOne`) and `Agriculture` programs (`deleteMany`).

*(Attach MongoDB Compass screenshots of Insert, Find, Update, and Delete below before submission.)*
