import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import './appointementPage.scss'

export default function Appointment(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', goal:'похудеть', comment:'' });
  const [sent, setSent] = useState(false);

  function handleSubmit(e){
    e.preventDefault();
    const payload = { clientId: localStorage.getItem('userId') || null, specialistId: id, date: new Date().toISOString(), goal: form.goal };
    api.post('/appointments', payload)
      .then(()=>{ setSent(true); setTimeout(()=>navigate('/dashboard'),1500); })
      .catch(()=>{ setSent(true); setTimeout(()=>navigate('/dashboard'),1500); });
  }

  if(sent) return <div className="container">Спасибо! Ваша заявка отправлена.</div>;

  return (
    <section className="appointment container">
      <h2 className='title'>Запись на консультацию</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Имя<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></label>
        <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></label>
        <label>Цель
          <select value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})}>
            <option>похудеть</option>
            <option>набрать массу</option>
            <option>поддержать форму</option>
            <option>улучшить самочувствие</option>
          </select>
        </label>
        <label>Комментарий<textarea value={form.comment} onChange={e=>setForm({...form,comment:e.target.value})} /></label>
        <div className="form-actions">
          <button className="btn" type="submit">Отправить заявку</button>
        </div>
      </form>
    </section>
  );
}
