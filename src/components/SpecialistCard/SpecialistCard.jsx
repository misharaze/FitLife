import React from 'react';
import { Link } from 'react-router-dom';
import './specialistCard.scss'

export default function SpecialistCard({spec}){
  return (
    <div className="spec-card">
      <img src={`https://i.pravatar.cc/150?u=${spec.id}`} alt={spec.name} />
      <h4>{spec.name}</h4>
      <p className="spec-role">{spec.specialization}</p>
      <p className="spec-exp">Опыт: {spec.experience ? spec.experience + ' лет' : '—'}</p>
      <div className="spec-footer">
        <div className="price">{spec.price} €</div>
        <Link to={`/specialists/${spec.id}`} className="btn small">Подробнее</Link>
      </div>
    </div>
  );
}
