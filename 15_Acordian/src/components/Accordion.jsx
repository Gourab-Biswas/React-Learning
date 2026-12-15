import React, { useEffect, useState } from 'react'
import faq from '../API/faq.json'

const Accordion = () => {

    const [data, setData] = useState([])

    useEffect(()=>{
        setData(faq)
    },[])

    console.log(data);
    

  return (
    <div className='accor'>
        <h1>The Accordion</h1>
        <div className="container">
            {
                data.map((curElem)=>{
                    return <div key={curElem.id} className='card'>
                        <div className='flex'>
                            <p>{curElem.question}</p>
                            <button>SHOW</button>
                        </div>
                        <p className='ans'>{curElem.answer}</p>
                    </div>
                })
            }
        </div>
    </div>
  )
}

export default Accordion