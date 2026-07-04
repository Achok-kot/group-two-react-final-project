export default function ProjectCard ({name, description, status, dueDate}){
    return (
        <div>
            <h3>Name: {name}</h3>
            <p>Description: {description}</p>
            <p>Status: {status}</p>
            <p>Due date: {dueDate}</p>
        </div>
    );
}