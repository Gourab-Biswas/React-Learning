import React, { useCallback, useState } from 'react'
import Helper from './Helper'

const UseCallbackLearn = () => {
    const [count, setCount] = useState(0)

    // const handleIncrement=()=>{
    //     console.log("INC Function call");
    //     setCount((prev)=>prev+1)
    // }

    const handleIncrement = useCallback(()=>{
        console.log("INC Function call");
        setCount((prev)=>prev+1)
    },[])



    // const handleDecrement=()=>{
    //     console.log("DEC Function call");
    //     setCount((prev)=>prev+1)
    // }


    const handleDecrement = useCallback(()=>{
        console.log("DEC Function call");
        setCount((prev)=>prev-1)
    },[])



  return (
    <div>
        <h1>{count}</h1>

        <Helper dataFun={handleIncrement}>Increment</Helper>
        <Helper dataFun={handleDecrement}>Decrement</Helper>
     
    </div>
  )
}

export default UseCallbackLearn