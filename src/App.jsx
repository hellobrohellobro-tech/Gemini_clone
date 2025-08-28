import React from 'react'
import Sidebar from './Component/Sidebar'
import Main from './Component/Main.jsx'

function App() {
  return (
    <div style={{display:'flex',justifycontent:'space-around',gap:'100px'}}>
      <Sidebar/>
      <Main/>
    </div>
  )
}

export default App
