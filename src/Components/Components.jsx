import React, { useState } from 'react'

const Components = (x) => {

    const [toggle,setCount]=useState(false)
  return (
    <div style={{background:'grey' , width:'50%'}}>
        <h1 style={{color:"orange"}}>Profile Card</h1>

        <h2>Pavan Kiran</h2>
        console.log(x)

        <p>hi this {x.name}  and my age is {x.age}</p>

<p style={{color:"lightgreen"}}> {toggle ?'': "I know Html,css,js and react" }</p>

        <button onClick={()=>setCount(!toggle)} style={{background:"orange",color:"whitesmoke",borderRadius:"10px",padding:"10px"}}>
            {toggle ? "click me for bio": "Experience in front end of 2 years"}
        </button>
      
    </div>
  )
}

export default Components
