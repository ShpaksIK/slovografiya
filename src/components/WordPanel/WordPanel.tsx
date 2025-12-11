import style from './wordpanel.module.css';

type WordPanelProps = {
  words: string[];
};

const WordPanel: React.FC<WordPanelProps> = ({ words }) => {
  return (
    <section className={style.panel}>
      <h2>Введенные слова</h2>
      {words.map((word: string) => (
        <button key={word} className={style.panel__word} title="Показать описание">
          <p className={style.panel__word__main}>{word}</p>
          <p className={style.panel__word__count}>10 слово</p>
        </button>
      ))}
    </section>
  );
};

export default WordPanel;
