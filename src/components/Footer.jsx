import React from 'react';

const Footer = () => {
    const ent = "CodeCraft Labs";
    const year = new Date().getFullYear();
    return (
         <footer>
            <p>&copy; {year} {ent}. All rights reserved.</p>
        </footer>
    );
}

export default Footer;