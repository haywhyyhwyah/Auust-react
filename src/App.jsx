import React from 'react'
import Navbar from './components/Navbar'
import Hersection from './components/Hersection'
import Cardsection from './components/Cardsection'
import Footer from './components/Footer'
import Work from './components/Work'
import NewSection from './components/NewSection'

const App = () => {
  return (
    <>
      <Navbar/>
      <Hersection/>
      <Cardsection/>
      <Footer/>
      <Work/>
      <NewSection/>
    </>
  )
}

export default App