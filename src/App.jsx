import React from "react";
import Apicall from "./Apicall";
import Movies from "./Movies";
import Lifecycle from "./Lifecycle";
import Detailform from "./Detailform";
import './App.css';
import Formreacthook from "./Formreacthook";
import Counter from "./Counter";   





function App(){
  return(  
   
    <div>
       {/* <Counter/>  */}
        {/* <h1>Vino</h1>
        <h1>ui</h1>
        <p>welcome to react</p> */} 
        <Apicall/>
        {/* <Lifecycle/> */}
        {/* <Movies name={"Bison"} rating={5}/>  // parent component in prop
        <Movies name={"Kandhara"} rating={5}/> */}
        {/* <Detailform/> */}
         {/* <Formreacthook/> */}
     
         
    </div>
    
    
  )


}
  export default App

