import mongoose from "mongoose";

const uri = "mongodb+srv://onduty:onduty123@cluster0.3bcfncl.mongodb.net/Mediji-p?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
  .then(() => {
    console.log("✅ Connected successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Connection failed:", err.message);
    process.exit(1);
  });
