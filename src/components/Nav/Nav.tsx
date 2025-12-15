import style from './nav.module.css';
import { RUSSIAN_ALPHABET } from '../../store/constants';
import { setCurrentLetter } from '../../store/reducers/wordSlice';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';

const Nav: React.FC = () => {
  const dispatch = useDispatch();
  const currentLetter = useSelector((state: RootState) => state.word.currentLetter);

  const handleButtonClick = (letter: string) => {
    dispatch(setCurrentLetter(letter));
  };

  return (
    <nav className={style.nav}>
      {RUSSIAN_ALPHABET.map((letter: string) => (
        <button
          key={letter}
          className={`
            ${style.nav__button} 
            ${currentLetter === letter.toLowerCase() ? style.nav__button_active : ''}`}
          onClick={() => handleButtonClick(letter)}
        >
          {letter}
        </button>
      ))}
    </nav>
  );
};

export default Nav;
