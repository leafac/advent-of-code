let input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

const buttons = input
  .trim()
  .split(" ")
  .map((buttonString) => {
    let match = buttonString.match(/^\[(?<A>\d+)\]$/);
    if (match !== null)
      return (display: string) => {
        const nextDisplay = String(Number(display + match!.groups!.A));
        return nextDisplay.length <= 4 ? nextDisplay : display;
      };
    match = buttonString.match(/^\[\*(?<A>\d+)\]$/);
    if (match !== null)
      return (display: string) => {
        const nextDisplay = String(Number(display) * Number(match!.groups!.A));
        return nextDisplay.length <= 4 ? nextDisplay : display;
      };
    match = buttonString.match(/^\[\/(?<A>\d+)\]$/);
    if (match !== null)
      return (display: string) =>
        String(Math.floor(Number(display) / Number(match!.groups!.A)));
    match = buttonString.match(/^\[(?<A>\d+)->(?<B>\d+)\]$/);
    if (match !== null)
      return (display: string) =>
        String(Number(display.replaceAll(match!.groups!.A, match!.groups!.B)));
    if (buttonString === "[oct]")
      return (display: string) => {
        const nextDisplay = Number(display).toString(8);
        return nextDisplay.length <= 4 ? nextDisplay : display;
      };
    if (buttonString === "[bksp]")
      return (display: string) => String(Number(("0" + display).slice(0, -1)));
    throw new Error();
  });

const numbers = new Set<number>();
const numbersQueue = new Set<number>([0]);
while (0 < numbersQueue.size) {
  const number = [...numbersQueue].pop()!;
  numbersQueue.delete(number);
  for (const button of buttons) {
    const newNumber = Number(button(String(number)));
    if (!numbers.has(newNumber)) {
      numbers.add(newNumber);
      numbersQueue.add(newNumber);
    }
  }
}
let sum = 0;
for (const number of numbers) sum += number;
console.log(sum);
