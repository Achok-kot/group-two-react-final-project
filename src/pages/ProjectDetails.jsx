
import { useParams } from "react-router-dom"
import projectData from "../data/projectData"
import { useState } from "react"
import tasks from "../data/tasksList"


export default function ProjectDetails (){
    const [tasksList, setTasks] = useState(tasks)
    const {id} = useParams()

    const project = projectData.find((pro) => pro.id == Number(id))
    
    if (!project) {
        return <div>Project not found</div>;
    }

    const projectTasks = tasks.filter(
        (task) => task.projectDataId === Number(id)
    )

    const totalTasks = tasks.length

    const completedTasks = tasks.filter((task) => task.status === "completed").length

    const progress = totalTasks === 0
                        ? 0
                        : (completedTasks/totalTasks)*100


    return(
        <div>
            <section>
                <h2>Project Information</h2>
                <hr />
                <h3>{project.ProjectName}</h3>
                <p>{project.Description}</p>
                <p> Status: {project.status}</p>
                <p>Due Date: {project.DueDate}</p>

            </section>  
                <hr />
             <section>
                <h2>Associated Tasks</h2>
                <ul>
                    {
                        tasks.map((task) => {
                            <li key={task.id}>
                                <div>
                                    {task.topic}
                                </div>
                                <span>
                                    {task.completed ?  "✔️" : "⏳"}
                                </span>
                            </li>
                        })
                    }
                </ul>
            </section>
                <hr />
             <section>
                <h2>Progress Percentage</h2>
                <div>
                    <h4>{Math.round(progress)}% Completed</h4>
                    <div>
                        <div className="progress-bar" role="progressbar" style={{width: `${progress}% `}}>

                        </div>
                    </div>
                    
                </div>
            </section>
        </div>
    )
}