import { useMemo, useState } from 'react';
import { useWordList } from '../../state/wordListContext';
import {
  createAnagramList,
  findAllSingleWordAnagrams,
  findAnagrams,
  MAX_WORD_LENGTH,
  type AnagramResult,
} from '../../logic/Anagramer';
import './AnagramsPanel.css';

const DICTIONARY_PREFIX = 'https://www.dictionary.com/browse/';
const WORD_LIST_UNAVAILABLE =
  'The word list is not available yet. Please try again in a moment, or reload the page if this keeps happening.';

export default function AnagramsPanel() {
  const wordList = useWordList();
  const anagramList = useMemo(() => wordList && createAnagramList(wordList), [wordList]);
  const [results, setResults] = useState<AnagramResult[]>([]);
  const [letters, setLetters] = useState('');
  const [minimumWordLength, setMinimumWordLength] = useState(3);
  const [excludedWordsString, setExcludedWordsString] = useState('');
  const [includedWordsString, setIncludedWordsString] = useState('');

  const lettersToSearch = letters.replace(/\s/g, '');
  const hasTooManyLetters = lettersToSearch.length > MAX_WORD_LENGTH;
  const excludedWords = excludedWordsString.split('\n').filter(w => w !== '');
  const includedWords = includedWordsString.split('\n').filter(w => w !== '');

  function findSingleWords() {
    if (!anagramList) {
      alert(WORD_LIST_UNAVAILABLE);
      return;
    }
    setResults(
      findAllSingleWordAnagrams(lettersToSearch, anagramList, minimumWordLength, excludedWords)
    );
  }

  function findAll() {
    if (!anagramList) {
      alert(WORD_LIST_UNAVAILABLE);
      return;
    }
    setResults(
      findAnagrams(lettersToSearch, anagramList, minimumWordLength, excludedWords, includedWords)
    );
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && !hasTooManyLetters) findAll();
  }

  return (
    <div className="anagrams-panel content-block">
      <h2>Find Anagrams</h2>
      <div className="content-section">
        <p>
          <input value={letters} onChange={e => setLetters(e.target.value)} onKeyDown={handleKeyDown} />
          {' '}Minimum word length{' '}
          <select
            value={minimumWordLength}
            onChange={e => setMinimumWordLength(parseInt(e.target.value))}
          >
            {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </p>
        <p>
          <button onClick={findSingleWords} disabled={hasTooManyLetters}>Find single words</button>{' '}
          Find all single word anagrams within the input, not necessarily using all letters
        </p>
        <p>
          <button onClick={findAll} disabled={hasTooManyLetters}>Find full anagrams</button>{' '}
          Find full multi-word anagrams (up to 1000 results)
        </p>
        <p>
          <textarea
            value={excludedWordsString}
            onChange={e => setExcludedWordsString(e.target.value)}
          />{' '}
          Excluded words (one per line)
        </p>
        <p>
          <textarea
            value={includedWordsString}
            onChange={e => setIncludedWordsString(e.target.value)}
          />{' '}
          Included words (one per line)
        </p>
      </div>
      <div className="content-section">
        {hasTooManyLetters ? (
          <div className="too-many-letters" role="alert">
            Too many letters: you have entered {lettersToSearch.length}, but the maximum is{' '}
            {MAX_WORD_LENGTH} (not including spaces).
          </div>
        ) : results.length === 0 ? (
          <div className="no-results">No results</div>
        ) : (
          results.map((result, i) => (
            <div key={i} className="anagram-result">
              {result.map((wordSet, j) => (
                <ul key={j}>
                  {wordSet.map(word => (
                    <li key={word}>
                      <a href={`${DICTIONARY_PREFIX}${word}`} target="_blank" rel="noreferrer">
                        {word}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
