import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard(){
  const [appointments, setAppointments] = useState([]);
  const userId = localStorage.getItem('userId');

  useEffect(()=>{
    if(!userId) return;
    api.get(`/appointments/client/${userId}`)
      .then(r=>setAppointments(r.data))
      .catch(()=>setAppointments([]));
  },[userId]);

  return (
    <section className="dashboard container">
      <h2>Мои заявки</h2>
      {appointments.length === 0 ? <p>У вас пока нет заявок.</p> : (
        <ul className="appointments-list">
          {appointments.map(a=> (
            <li key={a.id} className="appointment-item">
              <div><strong>Специалист:</strong> {a.specialistId}</div>
              <div><strong>Дата:</strong> {new Date(a.date).toLocaleString()}</div>
              <div><strong>Цель:</strong> {a.goal}</div>
              <div><strong>Статус:</strong> {a.status}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
