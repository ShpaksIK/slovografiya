import { useState } from 'react';
import style from './wordpanel.module.css';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { aboutWord } from '../../store/reducers/wordSlice';
import type { WordType } from '../../types/word';
import Modal from '../Modal/Modal';
import Loading from '../Loading/Loading';

const WordPanel: React.FC = () => {
  const dispatch = useDispatch();
  const words = useSelector((state: RootState) => state.word.openWords[state.word.currentLetter]);
  const currentLetter = useSelector((state: RootState) => state.word.currentLetter);
  const currentWordInformation = useSelector(
    (state: RootState) => state.word.currentWordInformation,
  );
  const currentWordInformationLoading = useSelector(
    (state: RootState) => state.word.currentWordInformationLoading,
  );

  const [isOpenWord, setOpenWord] = useState(false);
  const handleOpenWord = (word: WordType) => {
    setOpenWord((prev) => !prev);
    dispatch(
      aboutWord({
        ...word,
      }),
    );
  };

  return (
    <section className={style.panel}>
      {isOpenWord && (
        <Modal onClose={() => setOpenWord(false)}>
          <div className={style.info}>
            <h2>Информация о слове</h2>
            <b>{currentWordInformation?.text}</b>
            <div>
              <p className={style.info__label}>Описание</p>
              <Loading isLoading={currentWordInformationLoading} />
              <p className={style.info__text}>{currentWordInformation?.desc}</p>
            </div>
            {(currentWordInformationLoading || currentWordInformation?.wiki) && (
              <div>
                <p className={style.info__label}>Wikipedia</p>
                <Loading isLoading={currentWordInformationLoading} />
                <a className={style.info__text} href="https://ru.wikipedia.org/">
                  {currentWordInformation?.wiki}
                </a>
              </div>
            )}
          </div>
        </Modal>
      )}
      <h2>Введенные слова</h2>
      {!words && (
        <p className={style.panel__words_no}>
          Вы ещё не вводили слова на букву "{currentLetter}". Начните прямо сейчас!
        </p>
      )}
      <div className={style.panel__words}>
        {words?.map((word: string, index: number) => (
          <button
            key={`${word}-${index}`}
            className={style.panel__word}
            title="Показать описание"
            onClick={() =>
              handleOpenWord({
                id: index,
                text: word,
              })
            }
          >
            <p className={style.panel__word__main}>{word}</p>
            <p className={style.panel__word__count}>{index + 1} слово</p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default WordPanel;
