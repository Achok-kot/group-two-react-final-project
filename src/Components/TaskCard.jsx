export default function TaskCard ({ title, description, status, priority, assignedTo, dueDate  }){
    return (
        <div>
            <h3>Title: {title}</h3>
            <p>Description: {description}</p>
            <p>Status: {status}</p>
            <p>Priority: {priority}</p>
            <p>AssignetTo: {assignedTo}</p>
            <p>Due date: {dueDate}</p>
        </div>
    )
}