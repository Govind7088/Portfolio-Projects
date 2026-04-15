import { FaHtml5, FaCss3Alt, FaReact, FaPython, FaJava } from "react-icons/fa";
import { SiJavascript, SiDjango, SiFastapi, SiMysql, SiC } from "react-icons/si";

function Skills() {
  return (
    <section className="skills">

      <h1>My<span>Skills</span></h1>

      <div className="skills-container">

        <div className="skill">
          <i><FaHtml5 color="#E34F26" /></i>
          <p>HTML <span>90%</span></p>
          <div className="progress">
            <div className="progress-bar html"></div>
          </div>
        </div>

        <div className="skill">
          <i><FaCss3Alt color="#1572B6" /></i>
          <p>CSS3 <span>80%</span></p>
          <div className="progress">
            <div className="progress-bar css"></div>
          </div>
        </div>

        <div className="skill">
          <i><SiJavascript color="#F7DF1E" /></i>
          <p>JavaScript <span>70%</span></p>
          <div className="progress">
            <div className="progress-bar js"></div>
          </div>
        </div>

        <div className="skill">
          <i><FaReact color="#61DAFB" /></i>
          <p>ReactJs <span>50%</span></p>
          <div className="progress">
            <div className="progress-bar reactjs"></div>
          </div>
        </div>

        <div className="skill">
          <i><FaPython color="#3776AB" /></i>
          <p>Python <span>90%</span></p>
          <div className="progress">
            <div className="progress-bar python"></div>
          </div>
        </div>

        <div className="skill">
          <i><SiFastapi color="#009688" /></i>
          <p>FastAPI <span>70%</span></p>
          <div className="progress">
            <div className="progress-bar fastapi"></div>
          </div>
        </div>

        <div className="skill">
          <i><SiDjango color="#092E20" /></i>
          <p>Django <span>70%</span></p>
          <div className="progress">
            <div className="progress-bar django"></div>
          </div>
        </div>

        <div className="skill">
          <i><FaJava color="#007396" /></i>
          <p>Java With OOPs <span>60%</span></p>
          <div className="progress">
            <div className="progress-bar java-oops"></div>
          </div>
        </div>

        <div className="skill">
          <i><SiC color="#A8B9CC" /></i>
          <p>C <span>60%</span></p>
          <div className="progress">
            <div className="progress-bar c"></div>
          </div>
        </div>

        <div className="skill">
          <i><SiMysql color="#007396" /></i>
          <p>MySQL <span>75%</span></p>
          <div className="progress">
            <div className="progress-bar mysql"></div>
          </div>
        </div>

      </div>

    </section>
  )
}

export default Skills