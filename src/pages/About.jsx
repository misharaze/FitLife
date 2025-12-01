import React from 'react';
import "./About.scss"
export default function About(){
  return (
    <section className="about">
      <h2>О нас</h2>
      <p>FitLine — сервис онлайн-консультаций по питанию и фитнесу. Наша миссия — помочь людям достигать целей простыми шагами.</p>

      <div className="content">
        <h3>Как это работает</h3>
        <ol>
          <li>Вы выбираете цель и специалиста.</li>
          <li>Записываетесь на консультацию.</li>
          <li>Получаете индивидуальный план и рекомендации.</li>
        </ol>
      </div>
    </section>
  );
}
