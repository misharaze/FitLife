import React, { useState } from 'react';
import './Contact.scss'
export default function Contacts(){
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [sent, setSent] = useState(false);

  function submit(e){
    e.preventDefault();
    setSent(true);
    setTimeout(()=>setSent(false), 2000);
  }

  return (
    <section className="contacts container">
      <h2>Контакты</h2>
      <p>support@fitline.ru</p>
      {!sent ? (
        <form onSubmit={submit} className="form">
          <label>Имя<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></label>
          <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></label>
          <label>Сообщение<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required /></label>
          <div className="form-actions"><button className="btn">Отправить</button></div>
        </form>
      ) : <div className="success">Спасибо, сообщение отправлено.</div>}
    </section>
  );
}
