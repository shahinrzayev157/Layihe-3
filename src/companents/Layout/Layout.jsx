import React from 'react'
import Header from '../Header/Header'
import { Outlet } from 'react-router-dom'
import Hero from '../Hero/Hero'

const Layout = () => {
    return (
        <>  <Header />
            <Outlet />
            
        </>
    )
}

export default Layout