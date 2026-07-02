
import {Link} from 'react-router-dom';

export default function  Navbar() {
    return (
       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
         <div className="container-fluid">
            <Link className="navbar-brand"
              to ="/">
              Taskflow pro</Link>
                <button

                   className="navbar-toggler"

                    data-bs-toggle="collapse"

                     data-bs-target="#menu"

                    >

                    <span className="navbar-toggler-icon"></span>


                </button>

                <div
                 
                  className="collapse navbar-collapse"
                  id="menu">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">

                          <Link className="navbar-brand"
                           to ="/" 
                          className="nav-link"
                        >
                    Dashboard</Link>
                    </li>
                    <li className="nave-item">
                        <Link className="navbar-brand"
                          to ="/projects"
                           className="nav-link"
                    >
                   Projects</Link>
                   </li>
                    <li className= "nav-item">
                   <Link className="navbar-brand"
                    to ="/task"
                     className="nav-link"
                    >
                    Task</Link>
                    </li>
                    <li className="nav-item">
                    <Link className="navbar-brand"
                    to ="/team" 
                     className="nave-link"
                    >
                    Team</Link>
                    </li>
                    <li className="nave-item">
                    <Link className="navbar-brand"
                     to ="/about"
                      className="nave-link"
                     >
                    About</Link>
                    </li>
                    </ul>
                    
              </div>
         </div>
       </nav>
    );
}

