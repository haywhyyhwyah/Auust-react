import React from 'react'

const NewSection = () => {
    let myName = 'Haywhy'
    let myProfession = 'Software Developer'
    let myAge =30

    const clickMe = (num) => {
        let display = `${num} is already here`
        console.log(display);
        console.log('Here i am', num);
        document.getElementById('show').innerHTML = display
    }

    // const addUp = (num) => {
    //     num++
    // }

    return (
        <>
            <h1>My name is {myName}</h1>
            <h2>I am a {myProfession}</h2>
            <h3>I am {myAge} years old</h3>

            <button onClick={() => clickMe(12)}>Check</button>

            {/* <button onClick={() => addUp(12)}>Add up</button> */}

            <div id="show"></div>
        </>
    )
}

export default NewSection