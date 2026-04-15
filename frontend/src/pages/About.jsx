import Govind from "../assets/Govind.jpg";


function About() {
    return (
        <section id="about" className="about">
            <div className="about-container">
                <div className="about-image">
                    <img
                        src={Govind}
                        alt="Govind Maurya"
                        width="200"
                    />
                </div>
                <div className="about-text">
                    <h1>About<span>Me</span></h1>
                    <h3>Full Stack Developer</h3>
                    <p>
                        I am Govind Maurya, and i am Fresher but i am quick learner and easily
                        understand new task or ideas and technology and i am an aspiring Web Developer & Full Stack Developer.
                    </p>
                    <p>I enjoy building modern and responsive web applications using React
                        for the frontend and FastAPI for the backend.
                    </p>
                    <p>
                        I am passionate about learning new technologies and continuously
                        improving my development skills by building real-world projects.

                    </p>
                </div>
            </div>

        </section>
    )
}
export default About;