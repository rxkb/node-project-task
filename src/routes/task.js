const {getTasks,createTasks,updateTasks,deleteTasks} = require('../controllers/task')

const validateTask = require('../middlewares/validateTask')

const express = require('express')

const router = express.Router()

router.get('/tasks',getTasks)

router.post('/tasks',validateTask,createTasks)

router.patch('/tasks/:id',validateTask,updateTasks)

router.delete('/tasks/:id',deleteTasks)

module.exports = router





