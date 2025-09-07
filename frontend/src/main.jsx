
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './styles.css'

function Home(){ return (
  <div className="container">
    <h1>School Management System</h1>
    <p>Welcome — demo frontend. Use the backend API to onboard schools and create students.</p>
    <Link to='/onboard'>Onboard a School</Link>
  </div>
)}
function Onboard(){
  const [name,setName]=React.useState('');
  const [email,setEmail]=React.useState('');
  async function submit(e){
    e.preventDefault();
    const res = await fetch(import.meta.env.VITE_API_URL + '/api/schools', {
      method:'POST',
      headers:{'content-type':'application/json'},
      body:JSON.stringify({ name, adminEmail: email })
    });
    const data = await res.json();
    alert(JSON.stringify(data));
  }
  return (
    <div className="container">
      <h2>Onboard School</h2>
      <form onSubmit={submit}>
        <input placeholder="School name" value={name} onChange={e=>setName(e.target.value)} required />
        <input placeholder="Admin email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <button>Onboard</button>
      </form>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/onboard" element={<Onboard/>}/>
    </Routes>
  </BrowserRouter>
)
