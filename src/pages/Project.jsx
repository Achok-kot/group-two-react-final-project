import { useState } from "react";
import projectData from "../data/projectData"

export default function Project(){

    const [projects, setProjects] = useState(projectData);
    const [editPage, setEditPage] = useState(false);
    const [currentEdit, setCurrentEdit] = useState({
        id: "",
        ProjectName: "",
        Description: "",
        status: "",
        DueDate: ""
    })

    const [addNewProject, setAddNewProject] = useState({
       
        ProjectName: "",
        Description: "",
        status: "Pending",
        DueDate: ""
    })


    const handleDelete = (id) => {
        const updateProjects = projects.filter(project => project.id !== id)
        setProjects(updateProjects)
    }

    const handleEdit = (project) => {
        setCurrentEdit(project);
        setEditPage(true)
    }

    const handleChange = (e) => {
        setAddNewProject({
            ...addNewProject, [e.target.name] : e.target.value
        })
    }

    const addProject = (e) => {
        e.preventDefault();

        if (
        !addNewProject.ProjectName ||
        !addNewProject.Description ||
        !addNewProject.DueDate
     ) {
        alert("Please fill all fields");
        return;
    }

        const newEntry = {
              id: Date.now() , 
             
             ...addNewProject
        }

        setProjects([...projects, newEntry])

        setAddNewProject({
        
        ProjectName: "",
        Description: "",
        status: "Pending",
        DueDate: ""
        })
          
        
    }


    return(
        <div className="container-fluid">
            <h2 className="heck fw-bold text-center my-3">PROJECT PAGE</h2> 
           
                     
          <div className="background my-4 d-flex flex-column justify-content-between 
          align-items-center flex-md-row rounded py-3 px-5"
          >       
          <h3 className="lead">Create New Project</h3>  
            <div>
                <form className="row g-2 justify-content-center" onSubmit={addProject} >
                    <div className="col-md-3 col-10">
                        <input className="form-control" type="text" placeholder="Project-name"
                        name="ProjectName"
                        value={addNewProject.ProjectName}
                        onChange={handleChange}
                        />
                    </div>

                    <div className="col-md-3 col-10">
                        <textarea className="form-control" placeholder="Description"
                        name="Description"
                        value={addNewProject.Description}
                        onChange={handleChange}
                        ></textarea>
                    </div>

                    <div className="col-md-3 col-10">
                        <select className="form-select"
                          name="status"
                          value={addNewProject.status}
                          onChange={handleChange}
                        >
                         <option >Choose the Status</option>
                         <option >Pending</option>
                         <option > In-progress </option>
                         <option >Completed</option>

                       </select>
                    </div>

                    <div className="col-md-3 col-10">
                        <input type="date" className="form-control"
                         name="DueDate"
                         value={addNewProject.DueDate}
                         onChange={handleChange}
                        />
                    </div>
                  </form>            
            </div>
            <div className="my-2 align-items-center">
                <button className="btn btn-primary point py-2 rounded px-4" type="submit">Add Project</button>
            </div>

         </div>
          
         <div className="container-fluid mt-5">   
         <h3 className=" heck text-center my-3 fw-semi-bold"> Project List</h3>
         
         <div className="table-control">
                     
          <table className="table custom-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th className="heck">Project Name</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Action</th>
                </tr>

            </thead>

            <tbody>
                {projects.map((project, index) => (
                    <tr key={project.id}>
                        <td>{index + 1}</td>
                        <td>{project.ProjectName}</td>
                        <td>{project.Description}</td>
                        <td>{project.status}</td>
                        <td>{project.DueDate}</td>
                        <td className="">
                            <button className="button me-1 bg-success rounded text-center point"
                            onClick={() => handleEdit(project)}
                            >Edit</button>

                        
                            <button className="button text-center bg-danger rounded point"
                            onClick={()=> handleDelete(project.id)}
                            >Delete</button>
                        </td>

                    </tr>
                )
                
                
                )}
            </tbody>
         </table>
          </div>

         </div>

        
        </div>
    )


}