import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import Header from './components/Header'
import Bussines from './components/bussines'
import Poverful from './components/Poverful'
import Docm from './components/Docm'
import Customer from './components/Customer'
import Decoration from './components/Decoration'
import Logotip from './components/Logotip'
import Mark from './components/Mark'
import Frequently from './components/Frequently'
import Testimonials from './components/Testimonials'
import Start from './components/Start'
import Agency from './components/Agency'
function App() {

  return (
    <>
      <div>
        <Header/>
        <Bussines/>
        <Poverful/>
        <Docm/>
        <Customer/>
        <Decoration/>
        <Logotip/>
        <Mark/>
        <Frequently/>
        <Testimonials/>
        <Start/>
        <Agency/>
      </div>
    </>
  )
}

export default App
