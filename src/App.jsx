/* eslint-disable no-unused-vars */
import { useState } from "react";
import {getBibleVerse} from "./api/api";
import {generateRandomVerse} from "./api/api";

function App() {
  const [book, setBook] = useState("");
  const [chapter, setChapter] = useState("");
  const [verse, setVerse] = useState("");
  const [bibleData, setBibleData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [randomVerseData, setRandomVerseData] = useState([]);

  const handleSearchVerse = async () => {
    try {
      if (!book || !chapter || !verse) {
        setError("Please fill in all fields");
        return;
      }

      setLoading(true);
      setError(null);
      const data = await getBibleVerse(book.toUpperCase(), chapter, verse);
      setBibleData(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch verse. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRandomVerse = async () => {
    try{
      const data = await generateRandomVerse()
      console.log(data)
      setRandomVerseData(data)
    }catch(err){
      console.log(err)
    }
  }

  return (
    <div className="box">
      <h3>Inspire yourself with a Bible verse today</h3>
      <div className="input-box">
        <input
          type="text"
          placeholder="Enter book"
          onChange={(e) => setBook(e.target.value)}
        />
        <input
          type="number"
          placeholder="Chapter..."
          onChange={(e) => setChapter(e.target.value)}
        />
        <input
          type="number"
          placeholder="Verse"
          onChange={(e) => setVerse(e.target.value)}
        />
        <button onClick={handleSearchVerse}>Get Verse</button>
      </div>
      <div className="btn-bx">
        <button onClick={()=>handleGenerateRandomVerse()}>Random</button>
      </div>
      <div className="box2">
        {
          
        }

      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {bibleData && bibleData.verses && (
        <div className="bible-verse-box">
          <h4>Reference: {bibleData.reference}</h4>
          <p>
            <strong>Version:</strong> {bibleData.translation_name} (
            {bibleData.translation_id.toUpperCase()})
          </p>
          {bibleData.verses.map((item, index) => (
            <div key={index} className="bible-verse">
              <p><strong>Says: "</strong> {item.text}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
