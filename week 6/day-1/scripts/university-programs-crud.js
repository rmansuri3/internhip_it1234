// ============================================================
// University_Programs Database & Collection CRUD (Pages 8-10)
// ============================================================

// Step-1: Create Database & Collection
use University_Programs;

// Step-2: Insert Data (Create)
// Insert One
db.University_Programs.insertOne({
  Program_Name: "MCA",
  Department: "IT_CS",
  Fee: "65000"
});

// Insert Many (given examples + 10 new programs across 3 departments)
db.University_Programs.insertMany([
  { Program_Name: "BCA", Department: "IT_CS", Fee: "55000" },
  { Program_Name: "DCA", Department: "IT_CS", Fee: "10000" },

  // --- IT & Computer Science ---
  { Program_Name: "B.Tech CS", Department: "IT_CS", Fee: "75000" },
  { Program_Name: "M.Tech CS", Department: "IT_CS", Fee: "90000" },
  { Program_Name: "Cyber Security Diploma", Department: "IT_CS", Fee: "45000" },
  { Program_Name: "Data Science Certification", Department: "IT_CS", Fee: "35000" },

  // --- Management Department ---
  { Program_Name: "MBA", Department: "Management", Fee: "85000" },
  { Program_Name: "BBA", Department: "Management", Fee: "60000" },
  { Program_Name: "Business Analytics PG", Department: "Management", Fee: "95000" },
  { Program_Name: "Hotel Management Diploma", Department: "Management", Fee: "40000" },

  // --- Agriculture / Rural Development ---
  { Program_Name: "B.Sc Agriculture", Department: "Agriculture", Fee: "70000" },
  { Program_Name: "M.Sc Agriculture", Department: "Agriculture", Fee: "95000" },
  { Program_Name: "Organic Farming Diploma", Department: "Agriculture", Fee: "30000" },
  { Program_Name: "Agriculture Marketing Certificate", Department: "Agriculture", Fee: "25000" }
]);

// Step-3: Read Data (Find / FindOne)
print("--- Fetch All University Programs ---");
printjson(db.University_Programs.find().pretty().toArray());

print("--- Fetch One Result (Fee: 10000) ---");
printjson(db.University_Programs.findOne({ Fee: "10000" }));

print("--- Filter by Department (IT_CS) ---");
printjson(db.University_Programs.find({ Department: "IT_CS" }).toArray());

// Step-4: Update Data
// Update One value
db.University_Programs.updateOne(
  { Program_Name: "DCA" },
  { $set: { Fee: "12000" } }
);

// Update Many (Increase Fees of IT_CS department programs)
db.University_Programs.updateMany(
  { Department: "IT_CS" },
  { $set: { Fee: "75000" } }
);

// Step-5: Delete Data
// Delete One Document
db.University_Programs.deleteOne({ Program_Name: "DCA" });

// Delete Many Example
db.University_Programs.deleteMany({ Department: "Agriculture" });

print("--- Final Remaining Programs ---");
printjson(db.University_Programs.find().pretty().toArray());
