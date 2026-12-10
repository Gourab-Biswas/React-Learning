import React, { useReducer } from 'react'
import Usereducer from './Usereducer'

const ProperUseReducer = () => {
    const initialValue = {
        count:0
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
                break;
        }
    }


    const [state,dispatch]=useReducer(reducer,initialValue)
    
  return (
    <div>
        <h1>{state.count}</h1>
        <button onClick={()=>dispatch({type:"INC"})}>Increment</button>
        <br />
        <button onClick={()=>dispatch({type:"DEC"})}>Decrement</button>
        <br />
        <button onClick={()=>dispatch({type:"RST"})}>Reset</button>
    </div>
  )
}

export default ProperUseReducer