import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.scss';
import '../Styles/main.scss';

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="home-page after-redesign">

      {/* HERO */}
      <div className="hero container">
        <div className="hero-left">
          <h1 className="big-title">Персональные онлайн-консультации по питанию и фитнесу</h1>
          <p className="subtitle">Составим индивидуальный план питания и тренировок — под твой ритм жизни.</p>

          <div className="hero-actions">
            <button className="btn large" onClick={() => navigate('/specialists')}>Найти специалиста</button>
            <button className="btn outline large" onClick={() => navigate('/about')}>Как это работает</button>
          </div>

          <div className="quick-filters improved">
            <h4>Быстрый подбор</h4>
            <div className="chips big">
              <button className="chip" onClick={() => navigate('/specialists')}>Похудение</button>
              <button className="chip" onClick={() => navigate('/specialists')}>Набор массы</button>
              <button className="chip" onClick={() => navigate('/specialists')}>Поддержка здоровья</button>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card upgraded">
            <h3>Что ты получишь</h3>
            <ul>
              <li><span>✔</span> Индивидуальный план питания</li>
              <li><span>✔</span> Программа тренировок под уровень</li>
              <li><span>✔</span> Поддержка специалиста после сессии</li>
            </ul>
            <div className="highlight">
              Зарегистрируйся и получи пробную консультацию
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="container features">
        <div className="feature">
          <h4>Индивидуальные планы</h4>
          <p>Учитываем аллергию, вкусы и график.</p>
        </div>
        <div className="feature">
          <h4>Онлайн и удобно</h4>
          <p>Консультация из дома или в перерыве.</p>
        </div>
        <div className="feature">
          <h4>Проверенные специалисты</h4>
          <p>Наши эксперты подтверждают опыт и квалификацию.</p>
        </div>
      </div>

      {/* RESULTS — ДО/ПОСЛЕ */}
      <section className="results container">
        <h2>Результаты клиентов</h2>

        <div className="results-grid">
          <div className="result-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpyF53Os_5sw-k2Jj5xAPxi8OYZ5ELAAL5cQ&s" alt="before-after" />
            <p>–8 кг за 6 недель по индивидуальному плану</p>
          </div>

          <div className="result-card">
            <img src="https://static.tildacdn.com/tild3963-3561-4530-a332-643163393934/IMAGE_2024-07-19_102.jpg" alt="before-after" />
            <p>Уменьшение отёков и улучшение кожи</p>
          </div>

          <div className="result-card">
            <img src="https://trener59.ru/wp-content/uploads/2024/04/nJGOSbialGM.jpg" alt="before-after" />
            <p>Набор +5 кг чистой массы за 2 месяца</p>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="steps container">
        <h2>Как проходит консультация</h2>

        <div className="steps-grid">
          <div className="step">
            <span>1</span>
            <h4>Выбираешь специалиста</h4>
            <p>Смотришь опыт, рейтинги, цену и профиль.</p>
          </div>

          <div className="step">
            <span>2</span>
            <h4>Проходишь видеосессию</h4>
            <p>Онлайн встреча длится 30–45 минут.</p>
          </div>

          <div className="step">
            <span>3</span>
            <h4>Получаешь план</h4>
            <p>PDF-план + рекомендации + поддержка.</p>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews container">
        <h2>Отзывы клиентов</h2>

        <div className="reviews-list">
          <div className="review">
            <p>“Очень мягкий подход, всё объяснили доступно, план подошёл идеально.”</p>
            <h5>— Алина, 27 лет</h5>
          </div>

          <div className="review">
            <p>“Сбросил 6 кг без стресса. Формат онлайн — супер!”</p>
            <h5>— Максим, 34 года</h5>
          </div>

          <div className="review">
            <p>“Кожа стала чище, отёки уменьшились. Рекомендую.”</p>
            <h5>— Ольга, 29 лет</h5>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq container">
        <h2>Частые вопросы</h2>

        <div className="faq-item">
          <h4>Подойдёт ли консультация новичкам?</h4>
          <p>Да, эксперт подбирает план под твой уровень.</p>
        </div>

        <div className="faq-item">
          <h4>Можно ли учитывать аллергию?</h4>
          <p>Да, план полностью адаптируется.</p>
        </div>

        <div className="faq-item">
          <h4>Можно ли перенести консультацию?</h4>
          <p>Да, перенос доступен в один клик.</p>
        </div>
      </section>

    </section>
  );
}
