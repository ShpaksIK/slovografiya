import style from './nav.module.css';
import { RUSSIAN_ALPHABET } from '../../store/constants';

const Nav: React.FC = () => {
  const handleButtonClick = (letter: string) => {
    // Logic
  };

  return (
    <nav className={style.nav}>
      {RUSSIAN_ALPHABET.map((letter: string) => (
        <button
          key={letter}
          className={style.nav__button}
          onClick={() => handleButtonClick(letter)}
        >
          {letter}
        </button>
      ))}
    </nav>
  );
};

export default Nav;
