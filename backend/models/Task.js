import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  taskName: String,
  type: String,
  notes: String,
  date: String,
  image: String,
});

export default mongoose.model("Task", taskSchema);
