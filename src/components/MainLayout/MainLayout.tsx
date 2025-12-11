import { useState } from 'react';
import style from './mainlayout.module.css';

const MainLayout: React.FC = () => {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (event: any) => {
    setInputValue(event.target.value);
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
          value={inputValue}
          onChange={handleChange}
          placeholder={`Слово на букву ${'А'}...`}
        />
        <button className={style.main__entryText__button} title="Ввести слово">{`>`}</button>
      </div>
    </main>
  );
};

export default MainLayout;
