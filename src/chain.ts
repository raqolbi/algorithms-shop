// A box with something in it, and a note that says where the next box is.
export type Link<T> = { value: T; next: Link<T> | undefined };

export function chain<T>(items: Iterable<T>): Link<T> | undefined {
  let first: Link<T> | undefined;
  for (const value of items) first = { value, next: first };
  return reverse(first);
}

export function toArray<T>(link: Link<T> | undefined): T[] {
  const items: T[] = [];
  for (; link; link = link.next) items.push(link.value);
  return items;
}

// Every arrow turns around. Three names are enough: the box, the one before it, and the one after it.
export function reverse<T>(link: Link<T> | undefined): Link<T> | undefined {
  let before: Link<T> | undefined;
  while (link) {
    const after = link.next;
    link.next = before;
    before = link;
    link = after;
  }
  return before;
}

// Two walkers, one twice as fast. If the chain bites its own tail, the fast one comes up behind the slow one.
export function hasLoop<T>(link: Link<T> | undefined): boolean {
  let slow = link;
  let fast = link;
  while (fast?.next) {
    slow = slow?.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
