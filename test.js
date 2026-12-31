const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { readWords, isCompoundWord, findLongestCompoundWords } = require("./main.js");

function findInFile(fileName) {
  return findLongestCompoundWords(readWords(path.join(__dirname, fileName)));
}

test("Input_01.txt gives the expected words", () => {
  assert.deepStrictEqual(findInFile("Input_01.txt"), ["ratcatdogcat", "catsdogcats"]);
});

test("Input_02.txt gives the expected words", () => {
  assert.deepStrictEqual(findInFile("Input_02.txt"), [
    "ethylenediaminetetraacetates",
    "electroencephalographically",
  ]);
});

test("a word made from exactly two smaller words is compound", () => {
  assert.strictEqual(isCompoundWord("catdog", new Set(["cat", "catdog", "dog"])), true);
});

test("the same smaller word can be used twice", () => {
  assert.strictEqual(isCompoundWord("catcat", new Set(["cat", "catcat"])), true);
});

test("a word is not compound just because it is in the list", () => {
  assert.strictEqual(isCompoundWord("hippo", new Set(["hippo"])), false);
});

test("a word with leftover letters is not compound", () => {
  assert.strictEqual(isCompoundWord("catxdog", new Set(["cat", "catxdog", "dog"])), false);
});

test("a wrong first split does not hide a correct one", () => {
  // "cats" + "and" fails, but "cat" + "sand" works.
  assert.strictEqual(isCompoundWord("catsand", new Set(["cat", "cats", "sand"])), true);
});

test("no compound words gives an empty result", () => {
  assert.deepStrictEqual(findLongestCompoundWords(new Set(["cat", "dog"])), []);
  assert.deepStrictEqual(findLongestCompoundWords(new Set()), []);
});

test("duplicates, empty lines and Windows line endings are handled", () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "compound-"));
  const file = path.join(folder, "words.txt");

  try {
    fs.writeFileSync(file, "cat\r\ncat\r\n\r\ncatdog\ncatdog\n\ndog\n");
    const words = readWords(file);
    assert.deepStrictEqual([...words], ["cat", "catdog", "dog"]);
    assert.deepStrictEqual(findLongestCompoundWords(words), ["catdog"]);
  } finally {
    fs.rmSync(folder, { recursive: true });
  }
});
