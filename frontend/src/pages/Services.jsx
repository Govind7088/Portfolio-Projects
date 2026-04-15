import { motion } from "framer-motion";
import Frontend from "../assets/Frontend.jpg"
import Backend from "../assets/Backend.jpg"
import Full_Stack from "../assets/Full_Stack.jpg"

function Services(){
    return(
        <section className="services">
            <h1>My<span>Services</span></h1>
            <div className="services-container">
                <motion.div whileHover={{scale:1.05, y:-10}} className="services-card">
                    <img src={Frontend} alt="Govind" />

                    <h3>Frontend Development</h3>
                    <p>Building responsive UI using React, HTML, CSS, and JavaScript.</p>
                </motion.div>
                <motion.div whileHover={{scale:1.05, y:-10}} className="services-card">
                    <img src={Backend} alt="Govind" />
                    <h3>Backend Development</h3>
                    <p>Development REST APIs using Python and FastAPI and Django also.</p>
                </motion.div>
                <motion.div whileHover={{scale:1.05, y:-10}} className="services-card">
                    <img src={Full_Stack} alt="Govind" />
                    <h3>Full Stack Development</h3>
                    <p>Creating complete web application using React and FastAPI and Django also.</p>
                </motion.div>
            </div>
        </section>
    )
}
export default Services;