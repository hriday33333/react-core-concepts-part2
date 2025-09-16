import { useState } from "react";

 export default function Counter(){
    const [count, setCount] = useState(0);
    const handelAdd =()=>{
        const newCount = count+1;
        setCount(newCount)
    }

    const counterStyle={
         border: "2px solid red",
    // padding: "10px",
    // margin: "10px",
    // textAlign: "center",
    // borderRadius: "10px",
    // width: "200px"
    }
    return(
        <div style={counterStyle}>
            <h3>count:- {count} </h3>
            <button onClick={handelAdd}>Add</button>
        </div>
    )
}