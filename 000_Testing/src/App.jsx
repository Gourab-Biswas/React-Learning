import React, { useState } from 'react'

const App = () => {
  const [arr, setarr] = useState([1,2,3])
  let xxx = arr.length
  return (
    <div>
<h1 >{arr}</h1>
<h3>{xxx}</h3>
<button onClick={()=>{
  let newArr = [...arr]
  newArr.push(0)
  setarr(newArr)
}}>click--click</button>
    </div>
  )
}

export default App