
import AppointmentPage from './pages/AppointementPage'
import About from './pages/About'
import Home from './pages/Home'
import Register from './pages/Register'
import Specialists from './pages/specialists'
import Dashboard from './pages/Dashboard'
import Video from './pages/Video'
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer';
import Contacts from './pages/Contact.jsx'
import Login from './pages/Login.jsx';
import NotFound from './pages/Notfound.jsx';
import SpecialistProfile from './pages/specialistProfile.jsx'
import './Styles/main.scss';

function App() {
  return (
    <div className="App">
   <Header />
<main className="container">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/specialists" element={<Specialists />} />
<Route path="/specialists/:id" element={<SpecialistProfile />} />
<Route path="/appointment/:id" element={<AppointmentPage />} />
<Route path="/contacts" element={<Contacts />} />
<Route path="/about" element={<About />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/video" element={<Video />} />
<Route path="*" element={<NotFound />} />
</Routes>
</main>
<Footer/>
    </div>
  );
}

export default App;
