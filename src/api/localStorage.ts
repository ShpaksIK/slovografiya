export const checkStorage = () => {
  if (!localStorage.getItem('slovography')) {
    const gameObject = JSON.stringify({});

    localStorage.setItem('slovography', gameObject);
  }
};

export const getWords = () => {
  const stringWords = localStorage.getItem('slovography');

  if (stringWords) {
    const parsedWords = JSON.parse(stringWords);
    for (const key in parsedWords) {
      parsedWords[key].reverse();
    }
    return parsedWords;
  }

  checkStorage();
  return {};
};

export const saveWord = (text: string) => {
  const gameObject = getWords();
  const firstLetter = text[0];

  if (!gameObject[firstLetter]) {
    gameObject[firstLetter] = [];
  }

  gameObject[firstLetter].reverse().unshift(text);

  localStorage.setItem('slovography', JSON.stringify(gameObject));
};

export const resetStorage = () => {
  localStorage.setItem('slovography', JSON.stringify({}));
};
