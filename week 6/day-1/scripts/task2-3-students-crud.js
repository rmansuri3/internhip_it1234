// ============================================================
// Task 2 & Task 3: students Collection CRUD (mongosh / Compass)
// ============================================================

// Switch to / create database
use InternshipDB;

// --- TASK 2: Insert Nikita & Query ---
db.students.insertOne({
  name: "Nikita",
  age: 20,
  course: "Full Stack"
});

// Query Task 2 document
print("--- Task 2 Query: course = Full Stack ---");
printjson(db.students.find({ course: "Full Stack" }).toArray());

// --- TASK 3: Full CRUD Operations on students ---

// 1. CREATE (Insert One & Insert Many)
db.students.insertOne({
  name: "Rahul",
  age: 22,
  course: "Node.js"
});

db.students.insertMany([
  { name: "Sara", age: 21, course: "MERN Stack" },
  { name: "Ajay", age: 23, course: "Full Stack" }
]);

// 2. READ (Find All, Filter & Pretty)
print("--- All Students ---");
printjson(db.students.find().pretty().toArray());

print("--- Filter by Name: Rahul ---");
printjson(db.students.find({ name: "Rahul" }).toArray());

// 3. UPDATE (updateOne & updateMany)
db.students.updateOne(
  { name: "Rahul" },
  { $set: { age: 25 } }
);

db.students.updateMany(
  { age: { $lt: 23 } },
  { $set: { status: "junior" } }
);

print("--- Students After Update ---");
printjson(db.students.find().toArray());

// 4. DELETE (deleteOne & deleteMany)
db.students.deleteOne({ name: "Sara" });
db.students.deleteMany({ age: { $gt: 24 } });

print("--- Remaining Students After Delete ---");
printjson(db.students.find().toArray());
