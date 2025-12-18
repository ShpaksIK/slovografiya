import classNames from 'classnames';
import Modal from '../Modal/Modal';
import style from './continue.module.css';
import { useDispatch } from 'react-redux';
import { resetWords } from '../../store/reducers/wordSlice';

type ContinueDeleteeProps = {
  onClose: () => void;
};

const ContinueDelete: React.FC<ContinueDeleteeProps> = ({ onClose }) => {
  const dispatch = useDispatch();

  const onResetWords = () => {
    dispatch(resetWords());
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <div className={style.continue__inner}>
        <h2>Подтверждение удаления</h2>
        <p>
          Вы уверены, что хотите очистить всю историю слов? После удаления невозможно вернуть
          прогресс.
        </p>
        <div className={style.continue__controls}>
          <button
            className={classNames(
              style.continue__controls__button,
              style.continue__controls_cancel,
            )}
            onClick={onClose}
          >
            Отмена
          </button>
          <button
            className={classNames(
              style.continue__controls__button,
              style.continue__controls_delete,
            )}
            onClick={onResetWords}
          >
            Удалить
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ContinueDelete;
