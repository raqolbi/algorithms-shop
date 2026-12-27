// Turns a text into a whole number from 0 to 4,294,967,295. The same text always gives the same number.
// (This recipe is called FNV-1a. The two odd numbers belong to it.)
export function hash(text: string): number {
  let number = 2166136261;
  for (let i = 0; i < text.length; i++) {
    number = Math.imul(number ^ text.charCodeAt(i), 16777619);
  }
  // Fold the front half over the back half, so that all of the number has a say in the last digits.
  return (number ^ (number >>> 16)) >>> 0;
}
