# Crossword Creator

Currently under construction

This project creates a static site containing tools to help with creating cryptic crosswords.

This site is hosted on Github pages, but as it doesn't use Jekyll you should be able to upload the final files to any static web host. No server side processing is needed.

Planned tools:
* [ ] Grid creation
  * [x] Display grid of given size
  * [x] Colour squares
  * [ ] Symmetry
  * [x] Clue numbering
  * [ ] Fill grid with random words
    * [ ] Use words from supplied list
  * [ ] Random grid creation
  * [x] Write letters in cells
  * [x] Navigate cells with arrow keys
* [ ] Area for notes
* [ ] Area for clues and answers
  * [x] Automatic matching of answers to grid answers
  * [ ] Allow multi answer clues (e.g. one clue for 4 across & 7 down)
* [x] Find words to fit with existing clues
* [x] Find words containing other words
* [x] Find words that match alternating letters
* [x] Find words beginning/ending with letters
* [ ] Anagram generation
  * [x] Same length word
  * [x] Multiple shorter words
  * [x] Fix some words
  * [x] Exclude some words
  * [x] Find all single words within the letters
  * [x] Minimum word length
  * [ ] Allow choice of dictionary
  * [ ] Allow users to upload replacement dictionary
  * [ ] Allow users to upload additional words
  * [ ] Get more results for long words
  * [ ] Improve performance for long words
* [ ] Reference pages
  * [ ] letter clues
  * [ ] keywords
  * [x] help page
* [x] Print out
* [x] Saving/loading crosswords
  * [x] Save with same filename as loaded
* [x] Title and author

## Word List

The word list used by this site is generated from http://app.aspell.net/create using SCOWL

To update the word list:
* Install [node.js](https://nodejs.org/en/)
* Open a command prompt in the project's root directory
* `node src/buildScripts/getWordList.js` to download a new list, replacing `src/data/wordList.txt`
* `node src/buildScripts/processWordList.js` to convert it to `docs/assets/js/processedWordList.json`, which is the file the site uses

If you want a different word list you can edit `getWordList.js` or manually download a new list from http://app.aspell.net/create and save it over `src/data/wordList.txt`. Either way, run `processWordList.js` afterwards or the site will keep using the old list.

## Development

The site is built with [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/) via [Vite](https://vite.dev/). The source is in `src/`.

### Running locally

* Open a command prompt in the project's root directory
* Before running for the first time run `npm install`
* `npm run dev`
* View the site at http://localhost:5173/ (the browser should open automatically). Don't use `/index.html`, as that shows the last build from `docs` instead of the current source

### Releases

To release:
* Merge the main branch into the release branch
* Stop any dev servers if they are running
* Delete the contents of `docs/build`
* On the release branch, from the project's root directory, run `npm run build`
* Commit and push the release branch to Github
* (If you've forked this project you'll need to configure your [Github pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages) appropriately)
