import React from "react";

function Movies(props){  // child component
    return(
        <div>
            <h4>{props.name}</h4>
            <h4>{props.rating}</h4>
        </div>
    )
}
export default Movies 