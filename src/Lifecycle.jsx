import React, { useState } from "react";
import { useEffect } from "react";

function Lifecycle(){
    const[count,setcount] = useState(0)
    
    const[name,setname] = useState("moon")

    // dependency array with particular state update:
    useEffect(()=>{
        console.log("Harry");  //mounting (component reload aagumbothu appear)

        return()=>{
            console.log("Dead"); //unmounting(clean up code) -> death and born ,mount aaitu previous unmount aagum (code clanup panitu )and then mount aagum 
                                 // unmounting nah return la ula code will run
        }
        
    },[name]) // dependency array -> mount aagumbothu matum useeffect will call and array la mention pana state update aagumbothu it will call
   
    
    // no dependency in useeffect:

    //     useEffect(()=>{
    //     console.log("Harry"); 

    //     return()=>{
    //         console.log("Dead"); 
    //     }
        
    // },)  // no dependency array means mount aagumbothu + update aagumbothu useeffect will csll 

    //empty dependency array:

       //     useEffect(()=>{
    //     console.log("Harry"); 

    //     return()=>{
    //         console.log("Dead"); 
    //     }
        
    // },[]) // empty dependency array means mount stage la matum call , state update aagumbothu not call


    const handleadd=()=>{
        setcount(count+1)
    }

    
    const handlename=()=>{
        setname("sun")
    }


    return(
        <div>
            <h2>Hook-UseEffect</h2>

            <button onClick={handleadd}>add</button>
        
            <button onClick={handlename}>NameChange</button>
             

           {count} {name}
         
        </div>
    )
}
export default Lifecycle




// syntax of useeffect:  3 arguments

// useEffect(()=>{
//     //func code will run here

//     return(
//         // un mounting (clean up code) runs here
//     )

// },[]) // dependency array