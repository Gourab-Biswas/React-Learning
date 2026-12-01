import React from 'react'
import { useState } from 'react'

const Toggel = () => {

    const [isOn, setIsOn] = useState(false)

    console.log(isOn);
    

  return (
    <div className='Toggel' style={{backgroundColor:isOn?"green":"",cursor:"pointer"}} onClick={(e)=>{
        setIsOn(!isOn)
    }}>
        <div className={`circle ${isOn?"on":"off"}`}>
            <span>{isOn?"on":"off"}</span>
        </div>
    </div>
  )
}

export default Toggel