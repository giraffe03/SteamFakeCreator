import { useState } from 'react'
import './App.css'
import TextArea from './components/TextArea'
import Header from './components/Header'
import ChatBox from './components/ChatBox'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="main-container">
        <Header />
        <div className="divider"></div>
        <TextArea />
        <ChatBox />
      </div>
    </>
  )
}

export default App
