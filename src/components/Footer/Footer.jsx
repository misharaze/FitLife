import React from 'react';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} FitLine</div>
        <div>support@fitline.ru</div>
      </div>
    </footer>
  );
}
