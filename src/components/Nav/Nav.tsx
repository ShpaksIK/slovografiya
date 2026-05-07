import style from './nav.module.css';
import { RUSSIAN_ALPHABET } from '../../store/constants';
import { setCurrentLetter } from '../../store/reducers/wordSlice';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { useState } from 'react';
import Modal from '../Modal/Modal';
import classNames from 'classnames';
import { validateAuthForm } from '../../utils/validateAuthForm';

const Nav: React.FC = () => {
  const dispatch = useDispatch();
  const currentLetter = useSelector((state: RootState) => state.word.currentLetter);

  const handleButtonClick = (letter: string) => {
    dispatch(setCurrentLetter(letter));
  };

  type authModal = 'auth' | 'register' | null;
  const [typeAuthOpen, setTypeAuthModalOpen] = useState<authModal>(null);
  const setTypeAuthOpen = (type: authModal) => {
    setError('');
    setLoginValue('');
    setPasswordValue('');
    setRepeatPasswordValue('');
    setTypeAuthModalOpen(type);
  };

  const [loginValue, setLoginValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [repeatPasswordValue, setRepeatPasswordValue] = useState('');
  const [error, setError] = useState('');

  const onSubmitAuth = () => {
    if (!validateAuthForm(loginValue, passwordValue, setError)) return;
  }

  const onSubmitRegister = () => {
    if (!validateAuthForm(loginValue, passwordValue, setError)) return;

    if (repeatPasswordValue.trim() !== passwordValue.trim()) {
      setError('Пароли не совпадают');
      return;
    }
  }

  return (
    <nav className={style.nav}>
      <div className={style.nav__letters}>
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
      </div>

      <div className={style.nav__user}>
        <button className={classNames(style.nav__button, style.nav__button_sign)} onClick={() => setTypeAuthOpen('auth')}>Войти</button>
      </div>

      {typeAuthOpen === 'auth' && (
        <Modal onClose={() => setTypeAuthOpen(null)}>
          <div className={style.auth}>
            <h2>Войти</h2>

            <form className={style.auth__form}>
              <div className={style.auth__form__field}>
                <label>Логин</label>
                <input value={loginValue} onChange={(e) => setLoginValue(e.target.value)} />
              </div>
              <div className={style.auth__form__field}>
                <label>Пароль</label>
                <input type='password' value={passwordValue} onChange={(e) => setPasswordValue(e.target.value)} />
              </div>
            </form>

            <div className={style.auth__buttons}>
              <button className={style.auth__button} onClick={() => onSubmitAuth()} type='button'>Войти</button>
              <button className={style.auth__button__alt} onClick={() => setTypeAuthOpen('register')} type='button'>Нет аккаунта</button>
              <p>{error}</p>
            </div>
          </div>
        </Modal>
      )}

      {typeAuthOpen === 'register' && (
        <Modal onClose={() => setTypeAuthOpen(null)}>
          <div className={style.auth}>
            <h2>Регистрация</h2>

            <form className={style.auth__form}>
              <div className={style.auth__form__field}>
                <label>Логин</label>
                <input value={loginValue} onChange={(e) => setLoginValue(e.target.value)} />
              </div>
              <div className={style.auth__form__field}>
                <label>Пароль</label>
                <input type='password' value={passwordValue} onChange={(e) => setPasswordValue(e.target.value)} />
              </div>
              <div className={style.auth__form__field}>
                <label>Повтор пароля</label>
                <input type='password' value={repeatPasswordValue} onChange={(e) => setRepeatPasswordValue(e.target.value)} />
              </div>
            </form>

            <div className={style.auth__buttons}>
              <button className={style.auth__button} onClick={() => onSubmitRegister()} type='button'>Зарегистрироваться</button>
              <button className={style.auth__button__alt} onClick={() => setTypeAuthOpen('auth')} type='button'>Есть аккаунт</button>
              <p>{error}</p>
            </div>
          </div>
        </Modal>
      )}
    </nav>
  );
};

export default Nav;
