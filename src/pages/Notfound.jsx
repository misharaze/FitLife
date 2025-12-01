import React from 'react';
import { Link } from 'react-router-dom';
import './Nofound.scss'
export default function NotFound(){
  return (
    <section className="notfound container">
      <h2>Страница не найдена</h2>
      <p>Похоже, такой страницы нет.</p>
      <Link to="/" className="btn">На главную</Link>
    </section>
  );
}
