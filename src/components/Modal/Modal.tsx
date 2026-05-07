import type { ReactNode } from 'react';
import style from './modal.module.css';

interface ModalProps {
  onClose: () => void;
  children: ReactNode;
};

const Modal: React.FC<ModalProps> = ({ onClose, children }) => {
  return (
    <div className={style.modal__back} onClick={() => { }}>
      <div className={style.modal}>
        <button className={style.modal__close} onClick={onClose}>
          x
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
