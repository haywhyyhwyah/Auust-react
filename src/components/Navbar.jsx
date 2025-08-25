import React from 'react'

const Navbar = () => {
    return (
        <>
            <nav style={{backgroundColor: 'red', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 200px'}}>
                <h1>
                    EDOZZIER
                </h1>
                <ul style={{listStyle: 'none'}}>
                    <li style={{display: 'inline-block', marginLeft: "140px"}}>Home</li>
                    <li style={{display: 'inline-block', marginLeft: "140px"}}>About</li>
                    <li style={{display: 'inline-block', marginLeft: "140px"}}>Contact</li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar