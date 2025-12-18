import style from './wordpanel.module.css';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

const WordPanel: React.FC = () => {
  const words = useSelector((state: RootState) => state.word.openWords[state.word.currentLetter]);
  const currentLetter = useSelector((state: RootState) => state.word.currentLetter);

  return (
    <section className={style.panel}>
      <h2>Введенные слова</h2>
      {!words && (
        <p className={style.panel__words_no}>
          Вы ещё не вводили слова на букву "{currentLetter}".
        </p>
      )}
      <div className={style.panel__words}>
        {words?.map((word: string, index: number) => (
          <div
            key={`${word}-${index}`}
            className={style.panel__word}
          >
            <p className={style.panel__word__main}>{word}</p>
            <p className={style.panel__word__count}># {index + 1}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WordPanel;
