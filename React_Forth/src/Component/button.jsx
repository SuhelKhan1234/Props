import React from 'react'

const butto = (props) => {
  return (
    <div>

    {props.children}
    <button onClick={props.handleClick} >button 
    {props.text}
    </button>

    </div>
  )
}

export default button