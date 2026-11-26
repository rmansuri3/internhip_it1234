require("dotenv").config();
const { MongoClient } = require("mongodb");
const studentsData = require("./data/students.json");
const programsData = require("./data/university_programs.json");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

async function runTasks() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("Connected successfully to MongoDB!");

    // ====================================================
    // Task 2 & 3: InternshipDB -> students collection
    // ====================================================
    const internshipDb = client.db("InternshipDB");
    const students = internshipDb.collection("students");
    await students.deleteMany({});

    // Task 2: Insert Nikita & Query
    await students.insertOne(studentsData[0]);
    const fullStackStudents = await students.find({ course: "Full Stack" }).toArray();
    console.log("\n[Task 2] Query { course: 'Full Stack' }:", fullStackStudents);

    // Task 3: Insert Many, Read, Update, Delete
    await students.insertMany(studentsData.slice(1));
    await students.updateOne({ name: "Rahul" }, { $set: { age: 25 } });
    await students.updateMany({ age: { $lt: 23 } }, { $set: { status: "junior" } });
    await students.deleteOne({ name: "Sara" });
    await students.deleteMany({ age: { $gt: 24 } });

    const remainingStudents = await students.find().toArray();
    console.log("[Task 3] Remaining students after CRUD:", remainingStudents);

    // ====================================================
    // University_Programs -> University_Programs collection
    // ====================================================
    const uniDb = client.db("University_Programs");
    const programs = uniDb.collection("University_Programs");
    await programs.deleteMany({});

    // Insert One + Insert Many
    await programs.insertOne(programsData[0]);
    await programs.insertMany(programsData.slice(1));

    // Read
    const dcaProgram = await programs.findOne({ Fee: "10000" });
    const itPrograms = await programs.find({ Department: "IT_CS" }).toArray();
    console.log("\n[University_Programs] findOne Fee=10000:", dcaProgram);
    console.log(`[University_Programs] IT_CS count: ${itPrograms.length}`);

    // Update One & Update Many
    await programs.updateOne({ Program_Name: "DCA" }, { $set: { Fee: "12000" } });
    await programs.updateMany({ Department: "IT_CS" }, { $set: { Fee: "75000" } });

    // Delete One & Delete Many
    await programs.deleteOne({ Program_Name: "DCA" });
    await programs.deleteMany({ Department: "Agriculture" });

    const finalPrograms = await programs.find().toArray();
    console.log(`[University_Programs] Final remaining count: ${finalPrograms.length}`);
  } finally {
    await client.close();
    console.log("\nMongoDB connection closed.");
  }
}

runTasks().catch(console.error);
