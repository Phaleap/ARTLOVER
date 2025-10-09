import React from 'react'
import Navbar from './components/Navbar'
import FirstSection from './components/FirstSection'
import SecondSection from './components/SecondSection'
import ThirdSection from './components/ThirdSection'
import FourthSection from './components/FourthSection'
import FifthSection from './components/FifthSection'
import Footer from './components/Footer'
import Contact from './pages/Contact'
import Login from './pages/Login'
import { Routes, Route } from "react-router-dom";
import HistoryPart from './pages/HistoryPart'
import ArtistPart from './pages/ArtistPart'
import Shop from './pages/Shop'
import Cart from './pages/Cart'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar/>
            <FirstSection/>
            <SecondSection/>
            <ThirdSection/>
            <FourthSection/>
            <FifthSection/>
            <Footer/>
          </>
        } />

        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/artistpart" element={<ArtistPart/>} />
        <Route path="/historypart" element={<HistoryPart/>} />
        <Route path="/shop" element={<Shop/>}/>
        <Route path="/cart" element={<Cart/>}/>
      </Routes>
    </div>
  )
}

export default App
