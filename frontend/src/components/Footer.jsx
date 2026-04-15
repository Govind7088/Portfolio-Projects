function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
            <p>© {new Date().getFullYear()} Govind Maurya</p>       
        </footer>
    );
}
export default Footer;