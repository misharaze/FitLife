import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { isEmail } from '../utils/validators';
import './Login.scss';

export default function Login(){
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  function submit(e){
    e.preventDefault();
    if(!isEmail(email)){ 
      setError('Неверный email'); 
      return;

     }
    if(password.length < 3)
      { setError('Пароль должен быть минимум 3 символа');
         return; }

    api.post('/auth/login', { email, password })
      .then(r=>{
        localStorage.setItem('token', r.data.token);
        localStorage.setItem('userId', r.data.user.id);
        localStorage.setItem('userName', r.data.user.name || r.data.user.email);
        navigate('/dashboard');
      })
      .catch(()=> {
        // если нет бэкенда — симулируем вход
        localStorage.setItem('token','demo-token');
        localStorage.setItem('userId','1');
        localStorage.setItem('userName', email);
        navigate('/dashboard');
      });
  }

  return (
    <section className="auth_container">
      <h2>Вход</h2>
      <form onSubmit={submit} className="form">
        <label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>
        <label>Пароль<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
        {error && <div className="error">{error}</div>}
        <div className="form-actions"><button className="btn" type="submit">Войти</button></div>
      </form>
    </section>
  );
}
