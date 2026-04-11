import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './Component/Layout'
import Home from './Pages/Home'
import CreateAccount from './Component/CreateAccount'
import UserAdd from './Component/Ui/UserAdd'



const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Home />}/>
          <Route path='/account' index element={<CreateAccount />}/>
          <Route path='/user' index element={<UserAdd />}/>
        </Route>
      </Routes>
   </BrowserRouter>
  )
}

export default App
