import { Router } from "express";
import protect from "../middleware/authMiddleware.js";
import  {getTasks}  from "../controllers/taskController.js";
import { getTaskById } from "../controllers/taskController.js";
import { createTask } from "../controllers/taskController.js";
import { updateTask } from "../controllers/taskController.js";
import { deleteTask } from "../controllers/taskController.js";
import { getTopTags } from "../controllers/taskController.js";
//or import { getTasks, getTaskById, createTask, updateTask, deleteTask, getTopTags } from "../controllers/taskController.js"

const router = Router()
router.use(protect)

router.get('/', getTasks)
router.get('/tags/top', getTopTags)
router.get('/:id', getTaskById)

router.post('/', createTask)
router.put('/:id', updateTask)
router.delete('/:id', deleteTask)

export default router 