type Branch = { next: Map<string, Branch>; end: boolean };

// Every letter is a step. Words that begin the same walk the same way, until they part.
export class Trie {
  #root: Branch = { next: new Map(), end: false };
  branches = 0;

  add(word: string): void {
    let branch = this.#root;
    for (const letter of word) {
      let next = branch.next.get(letter);
      if (!next) {
        next = { next: new Map(), end: false };
        branch.next.set(letter, next);
        this.branches++;
      }
      branch = next;
    }
    branch.end = true;
  }

  // The first few words that begin like this, shortest way first within each branch.
  startingWith(start: string, count: number): string[] {
    let branch: Branch | undefined = this.#root;
    for (const letter of start) branch = branch?.next.get(letter);

    const found: string[] = [];
    const walk = (branch: Branch, word: string): void => {
      if (found.length === count) return;
      if (branch.end) found.push(word);
      for (const [letter, next] of branch.next) walk(next, word + letter);
    };
    if (branch) walk(branch, start);
    return found;
  }
}
