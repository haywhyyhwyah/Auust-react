import React from 'react'
import myImage from "../assets/edozzier laptop img.png"

const Hersection = () => {
    return (
        <>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '20px'}}>
            <h1 style={{fontWeight: 900, fontSize: "64px"}}>This is the Hero section</h1>
            <img src={myImage} alt="" style={{width: "700px"}} />
        </div>
        </>
    )
}

export default Hersection