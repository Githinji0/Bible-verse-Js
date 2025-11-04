/* eslint-disable no-unused-vars */
const BASE_URL = "https://bible-api.com/"


const getBibleVerse = async (book,chapter,verse)=>{
    try{
        const response = await fetch(`${BASE_URL} ${book}+${chapter}:${verse}`);
        const data = await response.json();
        return data;
    }catch(err){
        console.log(err,)
        return[]
    }
}

export default getBibleVerse;