import { motion } from "framer-motion";
import Authentication from "../assets/Authentication.jpg";
import Responsive from "../assets/Responsive.jpg";
import Todo from "../assets/Todo.jpg";
import Python_Game from "../assets/Python_Game.jpg";

function Project(){
    return(
        <section className="projects" id="portfolio">
                <h1>My<span>Projects</span></h1>
                
                <div className="projects-content">
                    <motion.div whileHover={{scale:1.05, y:-10}} className="projects-main-content">
                        <img 
                        src={Responsive}
                        alt="Responsive"
                        />
                            <a href="https://github.com/Govind7088/.CSS/blob/main/responsive.css.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            ><h3>Responsive Web Page</h3></a>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                Blanditiis earum in ea quo dicta quibusdam maxime ullam,
                                delectus saepe nisi aliquam mollitia numquam corrupti! 
                                Dolorum nemo quas tenetur error pariatur!
                            </p>
                            
                    </motion.div>
                    <motion.div whileHover={{scale:1.05, y:-10}} className="projects-main-content">
                        <img 
                        src={Todo}
                        alt="ToDo"
                        />
                            <a href="https://github.com/Govind7088/JavaScript/blob/main/Todo_list_Project.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            ><h3>To-Do List</h3></a>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                Blanditiis earum in ea quo dicta quibusdam maxime ullam,
                                delectus saepe nisi aliquam mollitia numquam corrupti! 
                                Dolorum nemo quas tenetur error pariatur!
                            </p>
                
                    </motion.div>
                    <motion.div whileHover={{scale:1.05, y:-10}} className="projects-main-content">
                        <img 
                        src={Python_Game}
                        alt="Python_Game"
                        />
                             <a href="https://github.com/Govind7088/Python/blob/main/project%202.py"
                            target="_blank"
                            rel="noopener noreferrer"
                            ><h3>Python Game</h3></a>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                Blanditiis earum in ea quo dicta quibusdam maxime ullam,
                                delectus saepe nisi aliquam mollitia numquam corrupti! 
                                Dolorum nemo quas tenetur error pariatur!
                            </p>
            
                    </motion.div>
                    <motion.div whileHover={{scale:1.05, y:-10}} className="projects-main-content">
                        <img 
                        src={Authentication}
                        alt="Authentication"
                        />
                            <a href="https://github.com/Govind7088/Django_React_Project"
                            target="_blank"
                            rel="noopener noreferrer"
                            ><h3>Authentication & Dashboard</h3></a>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                Blanditiis earum in ea quo dicta quibusdam maxime ullam,
                                delectus saepe nisi aliquam mollitia numquam corrupti! 
                                Dolorum nemo quas tenetur error pariatur!
                            </p>
                        
                    </motion.div>
                </div>

        </section>
    )
                    
}
export default Project;