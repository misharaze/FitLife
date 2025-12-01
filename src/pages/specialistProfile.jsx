import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import './specialistProfil.scss'

export default function SpecialistProfile(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [spec, setSpec] = useState(null);

  useEffect(()=>{
    api.get(`/specialists/${id}`)
      .then(r=>setSpec(r.data))
      .catch(()=>{
        const fallback = { id, name:'Jeanne Marraud', specialization:'Нутрициолог', experience:6, price:1300, bio:'Опытный специалист, составлю индивидуальный план питания и тренировок.' };
        setSpec(fallback);
      })
  },[id]);

  if(!spec) return <div className="container">Загрузка...</div>;

  return (
    <section className="spec-profile container">
      <div className="profile-grid">
        <div className="left">
          <img src={`https://i.pravatar.cc/240?u=${spec.id}`} alt="spec" />
          <h2>{spec.name}</h2>
          <p className="role">{spec.specialization}</p>
          <p>Опыт: {spec.experience} лет</p>
          <p className="price">Цена: {spec.price} €</p>
          <button className="btn" onClick={()=>navigate(`/appointment/${spec.id}`)}>Записаться</button>
        </div>
        <div className="right">
          <h3>О специалисте</h3>
          <p>{spec.bio}</p>

          <h4>Демо видеовстреча</h4>
          <div className="video-placeholder">
            <div className="video-plate">Видео: в продвинутой версии — рабочий Jitsi звонок. Сейчас заглушка.</div>
            <div className="video-actions">
              <button className="btn outline" onClick={()=>navigate('/video')}>Открыть видео</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
