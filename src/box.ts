export type Order = { name: string; kilos: number; fee: number };

// What is the most that you can earn with one full box? One row per order, one column per kilo.
export function fillBox(orders: Order[], kilos: number): { fee: number; chosen: Order[]; table: number[][] } {
  const table = [new Array<number>(kilos + 1).fill(0)];
  for (const [i, order] of orders.entries()) {
    const above = table[i];
    table.push(
      above.map((without, room) => {
        if (order.kilos > room) return without;
        return Math.max(without, order.fee + above[room - order.kilos]);
      }),
    );
  }

  // Walk back up. Where the number changed, that order went along.
  const chosen: Order[] = [];
  let room = kilos;
  for (let i = orders.length; i > 0; i--) {
    if (table[i][room] === table[i - 1][room]) continue;
    chosen.unshift(orders[i - 1]);
    room -= orders[i - 1].kilos;
  }
  return { fee: table[orders.length][kilos], chosen, table };
}
