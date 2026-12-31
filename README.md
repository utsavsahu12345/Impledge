# Compound Word Finder

## Overview

This program reads `Input_01.txt` and `Input_02.txt` and finds the longest and second longest compound words in each. A compound word is one that can be built entirely from two or more smaller words in the same file. The program also measures the processing time of each file, prints the results and saves them in `Output.txt`.

## Technologies

JavaScript on Node.js (version 18 or later), using only built-in modules. There are no packages to install.

## Approach

The program loads the words into a `Set`, then checks them from longest to shortest. Because of this order, the first two compound words found are the answers, so it can stop early instead of checking the whole file. If two words have the same length, the one that appears first in the file is chosen.

Each word is checked with dynamic programming. The array `canBuild` records whether the first `i` letters of the word can be built from words in the file. A position is marked true when an earlier position is already true and the letters between them form a known word. The complete word is never accepted as a single part, so every match uses at least two words.

## Data structures

- **Set:** removes duplicates and checks whether a word exists in constant time on average.
- **Sorted array:** gives the words from longest to shortest, which allows the early stop.
- **Boolean array:** stores the dynamic programming results so that no part of a word is solved twice.

## Complexity

For `N` words with a maximum length of `L`, sorting takes `O(N log N)` comparisons. Checking one word tests up to `O(L²)` substrings, each costing up to `O(L)` to slice and look up, so the worst case is `O(N log N + N × L³)`. In practice `L` is small and the early stop means only a small part of the list is checked. The words use `O(N × L)` space.

## How to run

Install [Node.js](https://nodejs.org), open a terminal in the project folder and run:

```bash
node main.js
```

The timing covers reading, sorting and searching each file, and varies between computers and runs. To run the tests, which cover both input files and the edge cases:

```bash
npm test
```
