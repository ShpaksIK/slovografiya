import style from './loading.module.css';

type LoadingProps = {
  isLoading: boolean;
};

const Loading: React.FC<LoadingProps> = ({ isLoading }) => {
  return (
    isLoading && (
      <div className={style.loading}>
        <div className={style.loading__block}></div>
      </div>
    )
  );
};

export default Loading;
