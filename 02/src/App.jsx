import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {

  const name = "Gaurav Shirsath"
  const age = 22

  return (
    <div>
      {/* <Navbar /> */}
      <Navbar />
      <h1>Hello {name}</h1>
      <p>Age: {age}</p>
      {/* <Card /> */}
      <Card />
    </div>
  )
}

export default App