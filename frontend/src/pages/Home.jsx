import { useEffect, useRef } from "react";
import Typed from "typed.js";
import GovindPhoto from "../assets/GovindPhoto.jpg";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";


function Home() {

    const el = useRef(null);

    useEffect(() => {

        const typed = new Typed(el.current, {
            strings: [
                "Web Developer",
                "Full Stack Developer",
            ],
            typeSpeed: 60,
            backSpeed: 40,
            loop: true
        });

        return () => {
            typed.destroy();
        };

    }, []);

    return (
        <section className="home">

            <div>
                <h2>Hello, It's Me</h2>
                <h1>Govind Maurya</h1>
                <h3>And I'm a</h3>
                <h2 className="animation">
                    <span ref={el}></span>
                </h2>

                <p>I build web applications using React and FastAPI.</p>
            
             <ul className="social-icons">
                <a href="https://facebook.com/Govind.2055131" target="_blank">
                    <FaFacebook />
                </a>

               <a href="https://instagram.com/shakya__govind__g" target="_blank">
                    <FaInstagram />
                </a>

                <a href="https://wa.me/+918920038152" target="_blank">
                    <FaWhatsapp />
                </a>

             </ul>

                
            </div>

            <img className="image"
                src={GovindPhoto}
                alt="Govind Maurya"
                width="200"
            />

        </section>
    );
}

export default Home;