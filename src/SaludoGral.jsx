import React from 'react'
import { Outlet } from 'react-router-dom'

export default function SaludoGral() {
  return (<>

    <div>
      Saludo general!
    </div>

    <a href='/saludo/chau'>chau</a>
    <p>      </p>
    <a href='/saludo/hola'>hola</a>

    <Outlet saludo="hola" />
  </>
  )
}
