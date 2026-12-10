import React, { useMemo } from 'react'
import { useState } from 'react'
import MemoChild from './MemoChild'

const Memos = () => {
    const [count, setCount] = useState(0)

    // let obj = {
    //   name:"gourab"
    // }

    let obj = useMemo(()=>{
      return {name:"gourab"}
    },[])



  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>INC</button>
        <MemoChild data={obj}/>
    </div>
  )
}

export default Memos