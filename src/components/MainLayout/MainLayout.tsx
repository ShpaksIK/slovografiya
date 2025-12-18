import { useEffect, useRef, useState } from 'react';
import style from './mainlayout.module.css';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { addWord, disableError } from '../../store/reducers/wordSlice';
import ArrowSVG from '../svg/ArrowSVG';

const MainLayout: React.FC = () => {
  const dispatch = useDispatch();
  const lastWord = useSelector((state: RootState) => state.word.currentWord);
  const isError = useSelector((state: RootState) => state.word.isError);
  const currentLetter = useSelector((state: RootState) => state.word.currentLetter.toUpperCase());

  const [inputValue, setInputValue] = useState('');
  const handleChange = (event: any) => {
    setInputValue(event.currentTarget.value);
  };

  const sendWord = () => {
    dispatch(addWord({ text: inputValue.replaceAll(' ', '').toLowerCase() }));
    setInputValue('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      sendWord();
    }
  };

  const entryTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isError) {
      entryTextRef.current?.classList.add(style.main__entryText_animationError);
      dispatch(disableError());
      setTimeout(() => {
        entryTextRef.current?.classList.remove(style.main__entryText_animationError);
      }, 2000);
    }
  }, [isError]);

  return (
    <main className={style.main}>
      <div className={style.main__info}>
        <h1>Игра "Словография"</h1>
        <h2 className={style.main__desc}>
          Назови как можно больше слово на заданную букву. Если не знаешь, воспользуйся подсказкой.
        </h2>
        <p className={style.main__current}>Сейчас слово на букву {currentLetter}</p>
      </div>
      <div className={style.main__entryText} ref={entryTextRef}>
        <input
          className={style.main__entryText__input}
          type="text"
          onKeyDown={handleKeyDown}
          value={inputValue}
          onChange={handleChange}
          placeholder={`Слово на букву ${currentLetter}...`}
        />
        <button
          className={style.main__entryText__button}
          title="Ввести слово"
          onClick={sendWord}
        ><ArrowSVG /></button>
      </div>
      <div className={style.main__under}>
        {lastWord && (
          <div className={style.main__under__lastWord}>
            <p className={style.main__under__lastWord__label}>Последнее слово</p>
            <p className={style.main__under__lastWord__word}>{lastWord}</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default MainLayout;
