import React from 'react';
import '../index.css';

const Header = () => {
    const userName = "Carlos";  

    return (
     <div>

        <header className = "box">
            
            <h1><u className='header-red'>Hi {userName}!</u> Welcome to CodeCraft Labs!</h1>
        </header>

            
    </div>

    );
}

export default Header;