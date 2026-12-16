import React from 'react'
import footerContact from "../API/footerContact.json"
import { Bs0CircleFill } from "react-icons/bs";
import { Bs1CircleFill } from "react-icons/bs";
import { Bs2CircleFill } from "react-icons/bs";


const ResponsiveContact = () => {

    const iconData = {
        Bs0CircleFill : <Bs0CircleFill/>,
        Bs1CircleFill : <Bs1CircleFill/>,
        Bs2CircleFill : <Bs2CircleFill/>,
    }

  return (
    <div>
        <h1>CONTACT US</h1>
        <div>
            {
                footerContact.map((curElem,idx)=>{
                    const {icon,title,email} = curElem
                    return <div key={idx}>
                        <h1>{iconData[icon]}</h1>
                        <p>TITLE : {title}</p>
                        <p>TITLE : {email}</p>
                    </div>
                })
            }
        </div>
    </div>
  )
}

export default ResponsiveContact