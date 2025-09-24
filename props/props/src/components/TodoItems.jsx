import React from 'react'

const TodoItems =(props) => {
  return (
    <li className='flex justify-between items-center p-[10px]'>
     <span>
    {props.completed ? <></> : <input type='checkbox' />}
      <span className='m-4'>{props.text}</span>
    </span>
      <p>...</p>
  
    </li>
  )
}

export default TodoItems
