import React, { useEffect, useState } from 'react';
import api from '../api';
import SpecialistCard from '../components/SpecialistCard/SpecialistCard';
import './specialist.scss';

export default function Specialists(){
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState('');

  useEffect(()=>{
    api.get('/specialists')
      .then(r=>setList(r.data))
      .catch(()=>{
        setList([
          { id:1, name:'Marion Perrin', specialization:'Нутрициолог', experience:5, price:60 },
          { id:2, name:'Pierre Erick', specialization:'Фитнес-тренер', experience:8, price:50 },
          { id:3, name:'Jeanne Marraud', specialization:'Диетолог', experience:4, price:75  }
        ]);
      })
  },[]);

  const filtered = list.filter(s=>
    s.name.toLowerCase().includes(filter.toLowerCase()) ||
    s.specialization.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section className="specialists">
      <h2>Наши специалисты</h2>
      <div className="search-row">
        <input placeholder="Поиск имени или специализации" value={filter} onChange={e=>setFilter(e.target.value)} />
      </div>
      <div className="grid">
        {filtered.map(spec=> <SpecialistCard key={spec.id} spec={spec} />)}
      </div>
    </section>
  );
}
