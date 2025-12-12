import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { WordType } from "../../types/word";
import { getWords, saveWord } from "../../api/localStorage";

type WordState = {
    openWords: {
        [key: string]: string[],
    };
    currentWordInformation: WordType & {
        desc: string;
        wiki?: string;
    } | null;
}

const initialState: WordState = {
    openWords: getWords(),
    currentWordInformation: null
}

const todoSlice = createSlice({
    name: 'word',
    initialState,
    reducers: {
        addWord: (state, action: PayloadAction<Omit<WordType, 'id'>>) => {
            const firstLetter = action.payload.text[0];
            state.openWords[firstLetter].push(action.payload.text);
            saveWord(action.payload.text);
        }
    }
});

export const {addWord} = todoSlice.actions;
export default todoSlice.reducer;