import React from "react";
import { useRef } from "react";

const Useref = () => {

    const username = useRef(null)
    
    
    
    
    return (
        <div>
      <form onSubmit={(e)=>{
          e.preventDefault()
          console.log(username.current.value);

      }}>
        <input type="text" ref={username} />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default Useref;
