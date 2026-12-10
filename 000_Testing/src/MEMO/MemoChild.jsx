import React from 'react'
import { memo } from 'react';
import { useRef } from 'react'

const MemoChild = ({data}) => {
  console.log(data);
  
    const refvalue=useRef(1)
    console.log("i render");
    
  return (
    <div>
        <h1>i render: {refvalue.current++}, {data.name}</h1>
    </div>
  )
}

export default memo(MemoChild)