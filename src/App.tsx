import MainLayout from './components/MainLayout/MainLayout';
import Nav from './components/Nav/Nav';
import WordPanel from './components/WordPanel/WordPanel';
import style from './app.module.css';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setCurrentLetter, setCurrentWord } from './store/reducers/wordSlice';
import NavBottom from './components/NavBottom/NavBottom';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setCurrentWord());
    dispatch(setCurrentLetter('а'));
  }, []);

  return (
    <>
      <Nav />
      <div className={style.wrapper}>
        <MainLayout />
        <WordPanel />
        <NavBottom />
      </div>
    </>
  );
};

export default App;
