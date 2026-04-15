import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { useState } from "react";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        const res = await fetch("http://127.0.0.1:8000/contacts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const data = await res.json();
        alert(data.message);

        setLoading(false);

        setFormData({
            name: "",
            email: "",
            message: ""
        });
    };

    return (
        <section className="contact">
            <h1><span>Contact</span>Me</h1>

            <p className="contact-email">govindshakya832@gmail.com</p>

            <p className="contact-subtext">
                Feel free to contact me!
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>

                <div className="contact-row">
                    <div className="contact-input-group">
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                        <label>Name</label>
                    </div>

                    <div className="contact-input-group">
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                        <label>Email</label>
                    </div>
                </div>

                <div className="contact-input-group">
                    <textarea name="message" value={formData.message} onChange={handleChange} required></textarea>
                    <label>Message</label>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Submit"}
                </button>

                <div className="contact-link-icon">
                    <ul className="social-icons">
                        <a href="https://facebook.com/Govind.2055131" target="_blank"><FaFacebook /></a>
                        <a href="https://x.com/GovindMaur64081" target="_blank"><FaTwitter /></a>
                        <a href="https://instagram.com/shakya__govind__g" target="_blank"><FaInstagram /></a>
                        <a href="https://wa.me/+918920038152" target="_blank"><FaWhatsapp /></a>
                    </ul>
                </div>

            </form>
        </section>
    );
}

export default Contact;