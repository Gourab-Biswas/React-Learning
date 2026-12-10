import React from 'react'
import UseMemoChild from './UseMemoChild'
import { useState } from 'react'

const UsesMemos = () => {
    const [count, setCount] = useState(0)
  return (
    <div>
        <UseMemoChild/>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>INC</button>
    </div>
  )
}

export default UsesMemos