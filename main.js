const fs = require("fs");
const path = require("path");

const INPUT_FILES = ["Input_01.txt", "Input_02.txt"];
const OUTPUT_FILE = "Output.txt";

// Reads a file and returns its unique, non-empty words as a Set.
function readWords(filePath) {
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  const words = new Set();

  for (const line of lines) {
    const word = line.trim(); // also removes the "\r" from Windows line endings
    if (word !== "") {
      words.add(word); // a Set ignores duplicates automatically
    }
  }

  return words;
}

// Returns true if the word can be built from two or more words in the Set.
//
// canBuild[i] answers: "can the first i letters be built from smaller words?"
// Example for "catsdog": canBuild[4] is true ("cats"), and "dog" is in the Set,
// so canBuild[7] is also true, which means the whole word can be built.
function isCompoundWord(word, words) {
  const canBuild = new Array(word.length + 1).fill(false);
  canBuild[0] = true; // zero letters need no words

  for (let end = 1; end <= word.length; end++) {
    for (let start = end - 1; start >= 0; start--) {
      // The complete word must not be used as a single part of itself.
      const isWholeWord = start === 0 && end === word.length;

      if (canBuild[start] && !isWholeWord && words.has(word.slice(start, end))) {
        canBuild[end] = true;
        break; // one valid way is enough
      }
    }
  }

  return canBuild[word.length];
}

// Returns up to two compound words, longest first.
function findLongestCompoundWords(words) {
  // The sort is stable, so words of equal length stay in file order.
  const longestFirst = [...words].sort((a, b) => b.length - a.length);
  const found = [];

  for (const word of longestFirst) {
    if (isCompoundWord(word, words)) {
      found.push(word);
      if (found.length === 2) {
        break; // every remaining word is the same length or shorter
      }
    }
  }

  return found;
}

// Processes one file and returns its results as text.
function processFile(fileName) {
  const startTime = process.hrtime.bigint();

  const words = readWords(path.join(__dirname, fileName));
  const [longest, secondLongest] = findLongestCompoundWords(words);

  const endTime = process.hrtime.bigint();
  const milliseconds = Number(endTime - startTime) / 1_000_000; // from nanoseconds

  return [
    `Input File: ${fileName}`,
    "",
    `Longest Compound Word: ${longest ?? "Not found"}`,
    `Second Longest Compound Word: ${secondLongest ?? "Not found"}`,
    `Time Taken: ${milliseconds.toFixed(2)} ms`,
  ].join("\n");
}

function main() {
  const results = [];

  for (const fileName of INPUT_FILES) {
    try {
      results.push(processFile(fileName));
    } catch (error) {
      results.push(`Input File: ${fileName}\n\nError: ${error.message}`);
      process.exitCode = 1;
    }
  }

  const report = results.join("\n\n");
  console.log(report);
  fs.writeFileSync(path.join(__dirname, OUTPUT_FILE), report + "\n");
}

// Run only when started with "node main.js", not when imported by test.js.
if (require.main === module) {
  main();
}

module.exports = { readWords, isCompoundWord, findLongestCompoundWords };
