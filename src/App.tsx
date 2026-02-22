import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import {Roll} from "./pages/roll"
import {Win} from "./pages/win"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Roll/>}/> 
          <Route path="/win/:points" element={<Win/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
