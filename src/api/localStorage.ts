export const checkStorage = () => {
    if (!localStorage.getItem('slovography')) {
        const gameObject = JSON.stringify({
            'А': ['Арбуз']
        });

        localStorage.setItem('slovography', gameObject);
    }
}

export const getWords = () => {
    const stringWords = localStorage.getItem('slovography');

    if (stringWords) {
        return JSON.parse(stringWords);
    }
    
    checkStorage();
}

export const saveWord = (text: string) => {
    const gameObject = getWords();

    const firstLetter = text[0];
    gameObject[firstLetter].push(text);

    localStorage.setItem('slovography', gameObject);
}