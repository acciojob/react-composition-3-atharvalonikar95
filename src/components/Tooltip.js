import React, { useState } from 'react'

const Tooltip = (props) => {
    const [v,setV]=useState(false)
  return (
    <div className='tooltip'
    onMouseEnter={()=>setV(true)} onMouseLeave={()=>setV(false)} 
    >
        {props.children}
        {v &&<span  className='tooltiptext'>{props.text}</span>}
    </div>
  )
}

export default Tooltip
