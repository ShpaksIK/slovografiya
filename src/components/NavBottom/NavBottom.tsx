import style from './navbottom.module.css';
import About from '../About/About';
import ContinueDelete from '../ContinueDelete/ContinueDelete';
import { useState } from 'react';

const NavBottom: React.FC = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isContinueDeleteOpen, setIsContinueDeleteOpen] = useState(false);

  return (
    <>
      {isAboutOpen && <About onClose={() => setIsAboutOpen(false)} />}
      {isContinueDeleteOpen && <ContinueDelete onClose={() => setIsContinueDeleteOpen(false)} />}
      <nav className={style.nav}>
        <button className={style.nav__button} onClick={() => setIsAboutOpen(true)}>
          <img src="" alt="Информация" title="Информация" />
        </button>
        <button className={style.nav__button} onClick={() => setIsContinueDeleteOpen(true)}>
          <img src="" alt="Сбросить" title="Сбросить" />
        </button>
      </nav>
    </>
  );
};

export default NavBottom;
