import React, { useState } from "react";


function Detailform(){

    const[name,setname]=useState("")
    const[age,setage]=useState("")
    const[mail,setmail]=useState("")

    const[slide,setslide]=useState(false)


   
    const handlename=(e)=>{
       setname(e.target.value)
      
   }

   const handleage=(e)=>{
    setage(e.target.value)
    
   }

    const handlemail=(e)=>{
    setmail(e.target.value)
  
    
   }


   const handlesubmit=()=>{
    setslide(true);
    
  
   }
    return(
        
       
        <div className="container">
            <h1>React Form</h1>

            {!slide ? (
                <div>
           <div>
            <label>NAME</label>
            <input className="input" onChange={handlename} placeholder="Enter"/>
            </div>
             
             <div>
            <label className="agelabel">AGE</label>
            <input className="ageinput" onChange={handleage} placeholder="Enter"/>
            </div>
             
             <div>
            <label>EMAIL</label>
            <input onChange={handlemail}type="email" placeholder="Enter"/>
            </div>
             
   
            
            <button onClick={handlesubmit}>SUBMIT</button>
              </div>

            ):(
<div className="filesub">
<h2>Name: {name}</h2>
<h2>Age:  {age}</h2>
<h2>Email: {mail}</h2>


<h2>File Submitted Successfully</h2>

    </div>
    )}
</div>
    )


}






        

export default Detailform