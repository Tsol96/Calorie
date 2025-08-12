
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import Profile from './pages/Profile'
import AddFood from './pages/AddFood'
import Pricing from './pages/Pricing'
import AdminPanel from './pages/AdminPanel'

export default function App(){
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/reports' element={<Reports />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/addfood' element={<AddFood />} />
          <Route path='/pricing' element={<Pricing />} />
          <Route path='/admin' element={<AdminPanel />} />
        </Routes>
      </Layout>
    </Router>
  )
}
