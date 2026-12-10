import React, { useReducer } from 'react'

const reducer=(state,action)=>{
console.log(action);
if(action.type === 'inc'){
    return state = state+1
}
if(action.type === 'dec'){
    return state = state-1
}

}

const Usereducer = () => {
    const [count, dispatch] = useReducer(reducer,0)
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>dispatch({type:"inc"})}>Increment</button>
        <button onClick={()=>dispatch({type:"dec"})}>Decrement</button>
    </div>
  )
}

export default Usereducer