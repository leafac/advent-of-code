let input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

const buttons = input
  .trim()
  .split(" ")
  .map((buttonString) => {
    let match = buttonString.match(/^\[(?<A>\d+)\]$/);
    if (match !== null)
      return (display: string) => String(Number(display + match!.groups!.A));
    match = buttonString.match(/^\[\*(?<A>\d+)\]$/);
    if (match !== null)
      return (display: string) =>
        String(Number(display) * Number(match!.groups!.A));
    match = buttonString.match(/^\[\/(?<A>\d+)\]$/);
    if (match !== null)
      return (display: string) =>
        String(Math.floor(Number(display) / Number(match!.groups!.A)));
    match = buttonString.match(/^\[(?<A>\d+)->(?<B>\d+)\]$/);
    if (match !== null)
      return (display: string) =>
        String(Number(display.replaceAll(match!.groups!.A, match!.groups!.B)));
    if (buttonString === "[oct]")
      return (display: string) => Number(display).toString(8);
    if (buttonString === "[bksp]")
      return (display: string) => String(Number(("0" + display).slice(0, -1)));
    throw new Error();
  });

const numbers = new Set<number>();
for (const button1 of buttons)
  for (const button2 of buttons)
    for (const button3 of buttons)
      numbers.add(Number(button3(button2(button1("0")))));
let sum = 0;
for (const number of numbers) sum += number;
console.log(sum);
