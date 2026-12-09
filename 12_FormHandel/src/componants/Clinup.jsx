import React, { useEffect, useState } from 'react'

const Clinup = () => {
    const [count, setCount] = useState(0)
useEffect(()=>{

    const id=setInterval(()=>{
        // setCount(count+1)
        setCount((pre)=>(pre + 1))
    },1000)

    return()=>clearInterval(id)
},[])

  return (
    <div>
        <h1>count: <span>{count}</span></h1>
    </div>
  )
}

export default Clinup