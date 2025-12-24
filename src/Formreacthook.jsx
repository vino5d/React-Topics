import React from "react";
import { useForm } from "react-hook-form";
import './Formreacthook.css';

function Formreacthook(){
     const {register, handleSubmit,} = useForm()
     

     const onSubmit =(data)=>
     {
        console.log(data);
        
     }
     
    return(

<div>


    <h1> REACT HOOK FORM</h1>
    <label>Enter Name:</label>
     <input {...register("name")} placeholder="Enter Name"/> <br></br>

    <label>Enter Age:</label>
     <input {...register("Age")} placeholder="Enter Age"/><br></br>

    <label>Enter Mail:</label>
     <input {...register("Mail")} placeholder="Enter Mail"/><br></br>

     <button onClick={handleSubmit(onSubmit)}>Submit</button>

     


</div>
    )
}


export default Formreacthook