const models = require("./models/Task");

const createTask = async (req, res) => {
	try {

  const {taskName,
  type,
  notes,
  date,
			image } = req.body
		const task = new task({
			taskName,type,notes,date
		})
		await task.save()
		res.status(201).json(task)
	}
	catch (error) {
		console.error("Error creating task:", error);
		res.status(500).json({ message: "Failed to create task" });
	}
}

module.exports ={createTask}