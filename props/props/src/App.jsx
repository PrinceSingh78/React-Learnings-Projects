import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import TodoItems from './components/TodoItems'
import Button from './components/Button'
import Counter from './components/Counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='w-[300px] p-[20px] font-sans bg-white rounded '>
       <Counter />
      <Header />
      <TodoItems text="Eat"/>
      <TodoItems  completed={true} text="sleep"/>
      <TodoItems text="code"/>
      <TodoItems text="Bath"/>
      <TodoItems text="Read" />
     
      <Button />
    </div>
  )
}

export default App
