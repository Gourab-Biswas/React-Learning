import React, { useReducer } from 'react'
import Usereducer from './Usereducer'

const ProperUseReducer = () => {
    const initialValue = {
        count:0,
        age:20
    }

    const reducer=(state,action)=>{
        console.log(action.type)

        switch (action.type) {
            case "INC":
                return {...state,count:state.count+1}
            case "DEC":
                return {...state,count:state.count-1}
            case "RST":
                return {...state,count:0}
            default:
                return state
                break;
        }
    }


    const [state,dispatch]=useReducer(reducer,initialValue)
    
  return (
    <div>
        <h1>{state.count}</h1>
        <p>my age is: {state.age}</p>
        <button onClick={()=>dispatch({type:"INC"})}>Increment</button>
        <br />
        <button onClick={()=>dispatch({type:"DEC"})}>Decrement</button>
        <br />
        <button onClick={()=>dispatch({type:"RST"})}>Reset</button>
    </div>
  )
}

export default ProperUseReducer