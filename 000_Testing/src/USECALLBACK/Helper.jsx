import React, { memo } from 'react'

const Helper = ({dataFun,children}) => {
    console.log(`helper button ${children} render`);
    
  return (
    <div>
        <button onClick={dataFun}>{children}</button>
    </div>
  )
}

export default memo(Helper) 