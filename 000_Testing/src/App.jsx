// import React, { useState } from 'react'

// const App = () => {
//   const [arr, setarr] = useState([1,2,3])
//   let xxx = arr.length
//   return (
//     <div>
// <h1 >{arr}</h1>
// <h3>{xxx}</h3>
// <button onClick={()=>{
//   let newArr = [...arr]
//   newArr.push(0)
//   setarr(newArr)
// }}>click--click</button>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//   const [isLogedIn, setIsLogedIn] = useState(true)
//   const [user, setuser] = useState('')
//   return (
//     <div>
//       {/* <p>{isLogedIn ? "You Are Loged In" : ""}</p> */}
//       {isLogedIn && <p>You Are Loged In</p> }
      
//       <p>{user ? `hello ${user}`:"Plese LogIn"}</p>
//       <button
//       onClick={()=>{
//         setIsLogedIn(!isLogedIn)
//       }}
//       >Toggol Login state</button>
//       <button
//       onClick={()=>{
//         setuser("Gourab")
//       }}
//       >set User</button>
//       <button
//       onClick={()=>{
//         setuser("")
//       }}
//       >clear User</button>
//     </div>
//   )
// }

// export default App


import React from 'react'
import Memos from './MEMO/Memos'
import UsesMemos from './USEMEMO/UsesMemos'
import UseCallbackLearn from './USECALLBACK/UseCallbackLearn'
import ResponsiveContact from './Pages/ResponsiveContact'

const App = () => {
  return (
    <div>
      {/* <Memos/> */}
      {/* <UsesMemos/> */}
      {/* <UseCallbackLearn/> */}
      <ResponsiveContact/>
    </div>
  )
}

export default App