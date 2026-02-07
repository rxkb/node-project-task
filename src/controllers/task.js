let TASKS = [
    {
        id:1,
        text:'Revise Intermediate JS',
        completed: false
    },
    {
        id:2,
        text:'Read 10 pages',
        completed: true
    },
    {
        id:3,
        text:'Prepare your meal',
        completed: false
    },
    {
        id:4,
        text:'Buy an antivirus',
        completed: false
    },
    {
        id:5,
        text:'Take your vitamins',
        completed: true
    }
]

let idTask = 6

const getTasks = (req,res) => {

    const {searchText, completed} = req.query

        let tasks = [...TASKS]

    if(searchText){
        tasks = tasks.filter(t => t.text.includes(searchText))
    }

    if(completed != undefined){
        let completedBoolean = completed == 'false' ? false : true
        tasks = tasks.filter(t => t.completed == completedBoolean)
    }
    res.json( 
        {
            status:'success',
            data:tasks
        }
    )
}

const createTasks = (req,res) => {

    const {text} = req.body

    const newTask = {
        id: idTask++,
        text: text,
        completed: false
    }

    TASKS.push(newTask)

    res.json( 
        {
            status:'success',
            message:'Task created'
        }
    )
}

const updateTasks = (req,res) => {

    const {id} = req.params

    const {text,completed} = req.body

    const taskToUpdate  = TASKS.find( t => t.id == id)

    if(!taskToUpdate){
        return res.status(404).json(
            {
                status:'FAILED',
                message:'Task not found'
            }

        )
    }

    if(text){
        taskToUpdate.text = text
    } else{
        
        return
        
    }

    if(completed != undefined){
        taskToUpdate.completed = completed == 'true' ? true : false
    } else{
        return
    }

    res.json({
        status:'Task updated',
    })

}

const deleteTasks = (req,res) =>{

 const { id } = req.params

  let existingTask = TASKS.find(t => t.id == id)

  if(!existingTask) {

    return res.status(404).json({
      status: 'FAILED',
      message: 'Task not found'
    })
    
  }

  TASKS = TASKS.filter(t => t.id != id)

  res.json({
    status: 'SUCCESS',
    message: 'Task deleted successfully!'
  })
}

module.exports = {getTasks,createTasks,updateTasks,deleteTasks}














