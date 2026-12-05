import React, { useState } from 'react'
import Login from './components/login/Login'
import ShopOwnerRegister from './components/register/ShopOwnerRegister';

// import { RoosterLogo } from './components/navbar/LoginNavbar'
// import ShopOwnerRegister from './components/register/ShopOwnerRegister'

function App() {
  const [page, setPage] = useState('login')

  
  return (
    <div className="min-h-screen ">
      
      {page === 'login' ? (
        <Login onRegister={() => setPage('register')} />
      ) : (
        <ShopOwnerRegister onLogin={() => setPage('login')} />
      )}
    </div>
  )
}

export default App