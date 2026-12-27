# Algorithms, in a small shop

Data structures and algorithms in TypeScript, written to be read: a growing list, a chain, a queue in a circle, a hash table, sorting, searching, trees, a heap, a trie, graphs, backtracking, dynamic programming, a cache and a Bloom filter. No packages, only what the language gives you.

It belongs to the series *Algorithms and Data Structures from Scratch* on [raqolbi.my.id](https://raqolbi.my.id/notes/series/algorithms/). Every part has a tag, `part-01` to `part-22`.

```sh
npm install
npm test
npm run check
node parts/01.ts
```

You need Node.js 24 or newer.

| Folder | What is in it |
| --- | --- |
| `src/` | the structures and the algorithms, each with a test that compares it with something simple |
| `parts/` | one program per part, which prints the tables from the article |
| `review/` | the report of the last part: quick to write, slow to run, and what each of its four steps costs |

`src/shop.ts` makes up the data: a shop with 800 products and a year of receipts. The same seed gives the same shop, so the counts on your computer are the same as in the articles. The milliseconds are not.

This code is meant for learning. In your own program, use what your language already has. The last part says what that is.

*Bahasa Indonesia: [README.id.md](README.id.md)*
