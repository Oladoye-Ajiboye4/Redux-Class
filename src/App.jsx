import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import './App.css'
import { increment, decrement, reset } from './redux/counterSlice'
import {update} from './redux/updateSlice'


function App() {
  const count = useSelector(state => state.count.value)
  const globalName = useSelector(state => state.change.name)

  const dispatch = useDispatch()
  const [locName, setLocName] = useState()

  const changeName = () => {
    dispatch(update(locName))
    setLocName('')
  }

  return (
    <>
      <h1>This is my current count = {count}</h1>
      <button onClick={() => {dispatch(increment())}}>Increment</button>
      <button onClick={() => {dispatch(decrement())}}>Decrement</button>
      <button onClick={() => {dispatch(reset())}}>Reset</button>

      <h1>Input...</h1>
      <input type="text" onChange={(e) => {setLocName(e.target.value)}} value={locName} />
      <button onClick={changeName}>Update</button>
      <h4>My name is {globalName}</h4>
    </>
  )
}

export default App
