import React from 'react'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import { Route, Routes } from 'react-router-dom'
import GlobalNotification from './Components/GlobalNotification'
import UserDashboard from './Individual Users/Pages/UserDashboard'
import AdminDashboard from './Admin/Pages/AdminDashboard'
import OrganizationDashboard from './Organization/Pages/OrganizationDashboard'

export default function App() {
  return (
    <>
      <GlobalNotification />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user-dashboard/*" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/organization-dashboard" element={<OrganizationDashboard />} />
      </Routes>
    </>
  )
}
