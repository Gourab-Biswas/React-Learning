import React, { useEffect, useState } from 'react'

const DateAndTime = () => {
    const [date, setDate] = useState(0)

    
    useEffect(()=>{

        setInterval(()=>{
            const newDate = new Date()  
            const onlytime = newDate.toLocaleTimeString()
            console.log(onlytime);
            setDate(onlytime)
        },1000)

    },[])

    
  return (
    <div>
        <h1>Time: {date}</h1>
    </div>
  )
}

export default DateAndTime