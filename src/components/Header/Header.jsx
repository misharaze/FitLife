import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Header.scss';

export default function Header(){
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  function logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    navigate('/');
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo" onClick={()=>navigate('/')}>FitLine</div>

        <nav className="main-nav">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/specialists">Специалисты</NavLink>
          <NavLink to="/about">О нас</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>

        <div className="auth">
          {token ? (
            <>
              <span className="user">{userName || 'Профиль'}</span>
              <button className="btn small" onClick={()=>navigate('/dashboard')}>Мои заявки</button>
              <button className="btn small ghost" onClick={logout}>Выйти</button>
            </>
          ) : (
            <>
              <button className="btn" onClick={()=>navigate('/login')}>Войти</button>
              <button className="btn outline" onClick={()=>navigate('/register')}>Регистрация</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
