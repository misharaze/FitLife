import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { isEmail, isStrongPassword } from '../utils/validators';
import "./Register.scss"
export default function Register(){
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'USER' });
  const [error, setError] = useState(null);

  function submit(e){
    e.preventDefault();
    if(!isEmail(form.email)){ setError('Неверный email'); return; }
    if(!isStrongPassword(form.password)){ setError('Пароль должен быть минимум 6 символов'); return; }

    api.post('/auth/register', form)
      .then(()=> navigate('/login'))
      .catch(()=> {
        // без бэкенда — симулируем успешную регистрацию
        navigate('/login');
      });
  }

  return (
    <section className="auth_container">
      <h2>Регистрация</h2>
      <form onSubmit={submit} className="form">
        <label>Имя<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></label>
        <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></label>
        <label>Пароль<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required /></label>
        <label>Роль
          <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
            <option value="USER">Пользователь</option>
            <option value="SPECIALIST">Специалист</option>
          </select>
        </label>
        {error && <div className="error">{error}</div>}
        <div className="form-actions"><button className="btn" type="submit">Зарегистрироваться</button></div>
      </form>
    </section>
  );
}
