// Import Dataset
import { useState } from "react";
import projects from "../data/projects";
import tasks from "../data/tasks";

export default function StatisticsCard () {

    const totalProjects = projects.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - CompletedTasks;

    return (
        <div>
            <h2>Statistics Dashboard</h2>

            <div>
                <p>Total Projects: {totalProjects} </p>
                <p>Total Tasks: {totalTasks}</p>
                <p>Completed Tasks: {completedTasks}</p> 
                <p>Pending Tasks: {pendingTasks}</p>
            </div>
        </div>
        
    );
}