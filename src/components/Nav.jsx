
import { useState } from "react";

const Nav = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const navLinks = [
    { id: 1, text: "Why Alivio" },
    { id: 2, text: "Solutions" },
    { id: 3, text: "Community" },
    { id: 4, text: "Pricing" }
  ];

  return (
    <>

      <nav className="navbar container">
        <div className="navbar__logo">Alivio</div>
        
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.id} className="navbar__link">
              {link.text}
            </li>
          ))}
        </ul>
        
        <div className="navbar__buttons">
          <button className="navbar__button navbar__button--signin">
            Sign in
          </button>
          <button 
            className="navbar__button navbar__button--primary"
            onClick={() => setIsPopupOpen(true)}
          >
            Start Trial
          </button>
        </div>
      </nav>


      {isPopupOpen && (
        <div className="modal" onClick={() => setIsPopupOpen(false)}>
          <div 
            className="modal__content" 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="modal__close"
              onClick={() => setIsPopupOpen(false)}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="modal__header">
              <h2 className="modal__title">Start Your Free Trial</h2>
              <p className="modal__description">
                Enter your email to get started
              </p>
            </div>

            <div className="modal__form">
              <input 
                type="email" 
                placeholder="Email address" 
                className="modal__input"
              />
              <input 
                type="password" 
                placeholder="password" 
                className="modal__input"
              />
              <button className="modal__submit">
                Start Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;