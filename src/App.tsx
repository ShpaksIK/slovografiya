import MainLayout from './components/MainLayout/MainLayout';
import Nav from './components/Nav/Nav';
import WordPanel from './components/WordPanel/WordPanel';
import style from './app.module.css';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setCurrentWord } from './store/reducers/wordSlice';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setCurrentWord());
  }, []);

  return (
    <>
      <Nav />
      <div className={style.wrapper}>
        <MainLayout />
        <WordPanel />
      </div>
    </>
  );
};

export default App;
