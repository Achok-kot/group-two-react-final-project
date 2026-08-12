import { useState } from "react"
import tasksList from "../data/tasksList"





export default function Tasks(){
    const [tasksDetails, setTake] = useState(tasksList)



    const [newTask, setNewTask] = useState({
        id: "",
        projectDataId: "",
        topic: "",
        description:" " ,
        priority: "",
        status: "",
        assignedMember: "",
        dueDate: ""
    })

    const [search, setSearch] = useState("")



    const [filterStatus, setStatus] = useState("All")

    /*const filteredTasks = tasksList.filter((task) => {
        const searchText = search.toLowerCase()

        const lookSearch  = (tasksList.topic || "").toLowerCase().includes(searchText)

        const getStatus = filterStatus === "All" || tasksList.status === filterStatus

        return lookSearch && getStatus


    })*/

     /*   const filteredTasks = (tasksList || []).filter((task) => {
            const searchText = search.toLowerCase()

            

            return(
                (task.topic || "").toLowerCase().includes(searchText) && 
                (filterStatus === "All" || tasksList.status === filterStatus)
            )
        })
        */
/*
        const filteredTasks = tasksList.filter((task) => {
            const Status = (task.status || "").toLowerCase();
            const filter = filterStatus.toLowerCase();

            return (
                (filter === "all" || Status === filter) && (task.topic || "").toLowerCase().
                includes(search.toLowerCase())
            )
        }) */

        const filteredTasks = tasksDetails.filter((task) => {
    const status = (task.status || "").toLowerCase();
    const filter = filterStatus.toLowerCase();

    return (
        (filter === "all" || status === filter) &&
        (task.topic || "").toLowerCase().includes(search.toLowerCase())
    );
});

/*
        const addTask = (e) => {
        e.preventDefault();

        const newAdd = {
              id: Date.now() , 
             
             ...newTask
        }

        setNewTask([...tasksList, newAdd])

        setNewTask({
        id: "",
        projectDataId: "",
        topic: "",
        description:" " ,
        priority: "",
        status: "",
        assignedMember: "",
        dueDate: ""
        
        })
          
        
    } */
        const addTask = (e) => {
    e.preventDefault();

    const newAdd = {
        ...newTask,
        id: Date.now(),
    };

    setTake([...tasksDetails, newAdd]);

    setNewTask({
        projectDataId: "",
        topic: "",
        description: "",
        priority: "",
        status: "",
        assignedMember: "",
        dueDate: "",
    });
};



const handleChange = (e) => {
    setNewTask({
        ...newTask,
        [e.target.name]: e.target.value,
    });
};

/*
    const handleChange = (e) => {
        setNewTask({
            ...addTask, [e.target.name] : e.target.value
        })
    }
   */ 

    return (
    <div className="tasks container-fluid ">
        <h2 className="text-center my-4" >Task Page</h2>
            

         <div  className="background my-4 d-flex flex-column justify-content-between 
          align-items-center flex-md-row rounded py-3   px-5 ">
              <h3 className="lead">Add Tasks Here</h3>
                <form className="row g-2 justify-content-center" onSubmit={addTask}>

                <div className="col-md-2 col-10">
                <input className="form-control" type="text" name="topic" placeholder="Add Task title"
                 value={newTask.topic} onChange={handleChange} /> </div>

                
                <div className="col-md-2 col-10">
                <textarea className="form-control" placeholder="Description" name="description" 
                 value={newTask.description} 
                onChange={handleChange}/> </div>

                <div className="col-md-2 col-10">
                <select className="form-select cursor" name="priority"
                 value={newTask.priority} onChange={handleChange}> 
                    <option >Choose priority</option>
                    <option>high</option>
                    <option >medium</option>
                    <option >low</option>
                </select> </div>
                   
                   
                <div className="col-md-2 col-10">
                <select className="form-select point" name="status" value={newTask.status} onChange={handleChange}> 
                    <option>Pending</option>
                    <option >In progress</option>
                    <option >completed</option>
                </select> </div>
   
                <div className="col-md-2 col-10">
               <input className="form-control" type="text" name="assignedMember"
                placeholder="Add member" value={newTask.assignedMember}  onChange={handleChange}/> </div>
                    
                <div className="col-md-2 col-10 ">
               <input className="form-control" type="date" name="dueDate" 
               value={newTask.dueDate} onChange={handleChange}/> </div>

               </form>

              <button className="btn btn-success point my-2" type="submit">Add Task</button>
             
            </div>


        <h3 className="my-5 text-center heck">TASKLISTS</h3>
      <div className="background my-4 d-flex flex-column justify-content-between 
          align-items-center flex-md-row rounded py-3   px-5">
            
            <div className="col-md-5 col-10">
              <input className="form-control"
                placeholder="Search Task"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
             />
            </div>

            <div className="col-md-5 mt-3 col-10">
               <select className="form-select"
                value={filterStatus}
                    onChange={(e) => setStatus(e.target.value)}
                >
                <option value="All">Select Status</option>
                <option value="pending">Pending</option>
                <option value="in progress" >In Progress</option>
                <option value="completed" >completed</option>
                </select>
            </div>
        </div >
      
        <div className="table-responsive-sm">
        <table className="table custom-table">
          <thead>   
            <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned Member</th>
                <th>Due Date</th>
            </tr>
            </thead>

            <tbody>
                {filteredTasks.map((task) => (
                    <tr key={task.id}>
                        <td>{task.topic}</td>
                        <td>{task.description}</td>
                        <td>{task.priority}</td>
                        <td>{task.status}</td>
                        <td>{task.assignedMember}</td>
                        <td>{task.dueDate}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>

       

    </div>

   
)}