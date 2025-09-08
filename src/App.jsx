import React from 'react'
import Welcome from './Components/Welcome'
import UserReg from './Components/UserReg'
import Home from './Components/Home'
import { Route, Routes } from 'react-router-dom'
import Tools from './subSections/Tools'
import Community from './subSections/Community'
import Progress from './subSections/Progress'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/register' element={<UserReg />}></Route>
        <Route path='/welcome' element={<Welcome />}></Route>
        <Route path='/tools' element={<Tools />}></Route>
        <Route path='/community' element={<Community />}></Route>
        <Route path='/progress' element={<Progress />}></Route>
      </Routes>
    </>
  )
}

export default App