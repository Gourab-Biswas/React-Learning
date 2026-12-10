import React from 'react'
import { useMemo } from 'react'

const UseMemoChild = () => {
    const sum = ()=>{
        let result = 0
        for(let i=0;i<=1000000000;i++){
            result += 1
        }
        return result
    }

// const value = sum()

   const value = useMemo(()=>{

         return sum();
    },[])

    
  return (
    <div>
        <h2>special: {value}</h2>
    </div>
  )
}

export default UseMemoChild