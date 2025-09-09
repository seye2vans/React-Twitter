import React from 'react'
import MainHeader from '../compoents/MainHeader'
import { Outlet } from 'react-router-dom'

export default function RouteLayout() {
  return (
    <>
        <MainHeader/>
        <Outlet/>
    </>

  )
}
