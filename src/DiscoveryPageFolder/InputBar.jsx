import { useState } from "react";


export default function InputBar(props)
{    
   
    // const data =  fetch(API);
    // const receivedData = data.then(res => res.json());
    // console.log(receivedData);
    return(
        <>
        <div className="Input-Discoverbar-container">
            <input type="text" name="text" id="text" className="InputBarForText" />
            {/* <input type="Submit" defaultValue="Search"  className="InputBarSubmitBtn"/> */}
        </div>
        </>
    )
}