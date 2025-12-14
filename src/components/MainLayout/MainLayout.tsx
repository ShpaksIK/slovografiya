import { useState } from 'react';
import style from './mainlayout.module.css';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { addWord } from '../../store/reducers/wordSlice';

const MainLayout: React.FC = () => {
  const dispatch = useDispatch();
  const lastWord = useSelector((state: RootState) => state.word.currentWord);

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

  return (
    <main className={style.main}>
      <div className={style.main__info}>
        <h1>Игра "Словография"</h1>
        <p className={style.main__desc}>
          Назови как можно больше слово на заданную букву. Если не знаешь, воспользуйся подсказкой.
        </p>
        <h2>Сейчас слово на букву {`А`}</h2>
      </div>
      <div className={style.main__entryText}>
        <input
          className={style.main__entryText__input}
          type="text"
          onKeyDown={handleKeyDown}
          value={inputValue}
          onChange={handleChange}
          placeholder={`Слово на букву ${'А'}...`}
        />
        <button
          className={style.main__entryText__button}
          title="Ввести слово"
          onClick={sendWord}
        >{`>`}</button>
      </div>
      <div className={style.main__under}>
        <button className={style.main__under__button}>Подсказка</button>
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
