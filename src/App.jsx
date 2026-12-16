import React from 'react'
import Header from './companents/Header/Header'
import Hero from './companents/Hero/Hero'
import Cards from './companents/Cards/Cards'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './companents/Layout/Layout'
import Detail from './pages/detail/Detail'
import Home from './pages/home/Home'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />} >
            <Route index element={<Home/>} />
            <Route path='/detail/:id' element={<Detail />} />

            <Route />

          </Route>


        </Routes>


      </BrowserRouter>
    </>
  )
}

export default App