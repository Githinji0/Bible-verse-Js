/* eslint-disable no-unused-vars */
const BASE_URL = "https://bible-api.com/";
const RANDOM_URL = "https://bible-api.com/data/web/random";

export const getBibleVerse = async (book, chapter, verse) => {
  try {
    const response = await fetch(`${BASE_URL} ${book}+${chapter}:${verse}`);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const generateRandomVerse = async () => {
  try {
    const response = await fetch(RANDOM_URL);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
    return [];
  }
};
