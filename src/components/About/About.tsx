import classNames from 'classnames';
import Modal from '../Modal/Modal';
import style from './about.module.css';

type AboutProps = {
  onClose: () => void;
};

const About: React.FC<AboutProps> = ({ onClose }) => {
  return (
    <Modal onClose={onClose}>
      <div className={style.about__inner}>
        <h2>Информация</h2>
        <div className={style.about__info}>
          <p className={style.about__info__label}>Название</p>
          <p className={style.about__info__content}>Словография</p>
        </div>
        <div className={style.about__info}>
          <p className={style.about__info__label}>Описание</p>
          <p className={style.about__info__content}>
            Игра в слова с фокусом на одну букву. Выбери любую букву алфавита и попробуй вспомнить
            как можно больше слов на неё.
          </p>
        </div>
        <div className={style.about__info}>
          <p className={style.about__info__label}>Репозиторий</p>
          <a href="https://github.com/ShpaksIK" target="_blank">
            https://github.com/ShpaksIK
          </a>
        </div>
      </div>
    </Modal>
  );
};

export default About;