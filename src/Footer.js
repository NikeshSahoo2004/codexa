
const Footer = () => {
    const date = new Date();
    return (
        <footer>
            Copyright &copy; {date.getFullYear()} Footer. All rights reserved.
        </footer>
    )
}

export default Footer;