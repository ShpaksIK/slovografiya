import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { WordType } from '../../types/word';
import { getWords, resetStorage, saveWord } from '../../api/localStorage';

type WordState = {
  currentWord: string | null;
  currentLetter: string;
  openWords: {
    [key: string]: string[];
  };
  currentWordInformation:
    | (WordType & {
        desc: string;
        wiki?: string;
      })
    | null;
  currentWordInformationLoading: boolean;
  isError: boolean;
};

const initialState: WordState = {
  currentWord: null,
  currentLetter: 'а',
  openWords: getWords(),
  currentWordInformation: null,
  currentWordInformationLoading: false,
  isError: false,
};

const todoSlice = createSlice({
  name: 'word',
  initialState,
  reducers: {
    addWord: (state, action: PayloadAction<Omit<WordType, 'id'>>) => {
      const firstLetter = action.payload.text[0];

      if (firstLetter !== state.currentLetter) {
        state.isError = true;
        return;
      }

      if (state.openWords[state.currentLetter]?.includes(action.payload.text)) {
        state.isError = true;
        return;
      }

      if (firstLetter.charCodeAt(0) < 1072 || firstLetter.charCodeAt(0) > 1105) {
        state.isError = true;
        return;
      }

      if (!state.openWords[firstLetter]) {
        state.openWords[firstLetter] = [];
      }

      state.openWords[firstLetter].push(action.payload.text);
      state.currentWord = action.payload.text;

      saveWord(action.payload.text);
    },
    aboutWord: (state, action: PayloadAction<WordType>) => {
      state.currentWordInformationLoading = true;
      setTimeout(() => {
        state.currentWordInformation = {
          id: action.payload.id,
          text: action.payload.text,
          desc: 'Test description',
          wiki: 'http://',
        };
        state.currentWordInformationLoading = false;
      }, 3000);
    },
    setCurrentWord: (state) => {
      if (state.openWords[state.currentLetter]) {
        state.currentWord = state.openWords[state.currentLetter][0];
      }
    },
    setCurrentLetter: (state, action: PayloadAction<string>) => {
      state.currentLetter = action.payload.toLowerCase();
      state.currentWord = state.openWords[state.currentLetter]?.at(-1) || '';
    },
    disableError: (state) => {
      state.isError = false;
    },
    resetWords: (state) => {
      state.openWords = {};
      resetStorage();
    },
  },
});

export const { addWord, aboutWord, setCurrentWord, setCurrentLetter, disableError, resetWords } =
  todoSlice.actions;
export default todoSlice.reducer;
