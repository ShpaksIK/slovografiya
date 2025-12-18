import style from './navbottom.module.css';
import About from '../About/About';
import ContinueDelete from '../ContinueDelete/ContinueDelete';
import { useState } from 'react';
import InfoSVG from '../svg/InfoSVG';
import ResetSVG from '../svg/ResetSVG';

const NavBottom: React.FC = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isContinueDeleteOpen, setIsContinueDeleteOpen] = useState(false);

  return (
    <>
      {isAboutOpen && <About onClose={() => setIsAboutOpen(false)} />}
      {isContinueDeleteOpen && <ContinueDelete onClose={() => setIsContinueDeleteOpen(false)} />}
      <nav className={style.nav}>
        <button
          className={style.nav__button}
          onClick={() => setIsAboutOpen(true)}
          title="Информация"
        >
          <InfoSVG />
        </button>
        <button
          className={style.nav__button}
          onClick={() => setIsContinueDeleteOpen(true)}
          title="Сброс слов"
        >
          <ResetSVG />
        </button>
      </nav>
    </>
  );
};

export default NavBottom;
