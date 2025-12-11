import MainLayout from './components/MainLayout/MainLayout';
import Nav from './components/Nav/Nav';
import WordPanel from './components/WordPanel/WordPanel';
import style from './app.module.css';
import { testWords } from './store/constants';

const App = () => {
  return (
    <>
      <Nav />
      <div className={style.wrapper}>
        <MainLayout />
        <WordPanel words={testWords} />
      </div>
    </>
  );
};

export default App;
