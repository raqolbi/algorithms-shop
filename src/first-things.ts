import { Ring } from "./ring.ts";

// `needs` says for every job what has to be finished before it. Out comes an order in which it can be done.
export function inOrder(needs: Record<string, string[]>): { order: string[]; stuck: string[] } {
  const waitingFor = new Map(Object.entries(needs).map(([job, before]) => [job, before.length]));
  const ready = new Ring<string>();
  for (const [job, count] of waitingFor) if (count === 0) ready.add(job);

  const order: string[] = [];
  for (let done = ready.take(); done !== undefined; done = ready.take()) {
    order.push(done);
    for (const [job, before] of Object.entries(needs)) {
      if (!before.includes(done)) continue;
      const left = (waitingFor.get(job) ?? 0) - 1;
      waitingFor.set(job, left);
      if (left === 0) ready.add(job);
    }
  }
  return { order, stuck: Object.keys(needs).filter((job) => !order.includes(job)) };
}
