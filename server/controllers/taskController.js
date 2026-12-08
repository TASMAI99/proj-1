import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const tasks = await Task.find().skip((page - 1) * limit).limit(limit);
    const total = await Task.countDocuments()
    res.status(200).json({
      tasks,page,total,totalPages: Math.ceil(total/limit)
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getTaskById = async(req, res) => {
    try {
        const task = await Task.findById(req.params.id) 

         if (!task) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}

export const createTask = async (req, res) => {
    try {
         const { title, description, status, tags, createdby } = req.body;

         const task = await Task.create({
            title, description, status, tags, createdby
         })
         res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const updateTask = async (req, res) => {
    try {
        const { title, description, status, tags, createdby } = req.body;

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            {title, description, status, tags, createdby},
            {new: true}
        )

        if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

     res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        
            if (!task) {
              return res.status(404).json({ message: "Task not found" });
            }
        
            res.status(200).json({ message: "Task deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getTopTags = async (req, res) => {
    try {
                const tags = await Task.aggregate([
          { $unwind: "$tags" },                                  // one row per tag
          { $group: { _id: "$tags", count: { $sum: 1 } } },      // count each tag
          { $sort: { count: -1, _id: 1 } },                      // highest first
          { $limit: 5 },                                         // keep 5
          { $project: { _id: 0, tag: "$_id", count: 1 } },       // rename _id to tag
        ]);
    
        res.status(200).json(tags);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}