import React from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Card from './components/Card.jsx'

function App() {
 

  return (
    <>
      <Navbar />
      <div className="cards">
        <Card title="Card 1" description="This is the content of card 1." />
        <Card title="Card 2" description="This is the content of card 2." />
        <Card title="Card 3" description="This is the content of card 3." />
         <Card title="Card 4" description="This is the content of card 4." />
      </div>
      <Footer />
    </>
  )
}

export default App
