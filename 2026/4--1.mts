let input = `
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`;

const barcodes = input
  .trim()
  .split("\n")
  .map((line) => line.split(""));

let totalCost = 0;
for (const barcode of barcodes)
  cost: for (let cost = 1; ; cost++) {
    const instructions = new Array(cost).fill("?");
    for (
      let barcodeIndex = 0;
      barcodeIndex < barcode.length;
      barcodeIndex += cost
    )
      for (
        let instructionsIndex = 0;
        instructionsIndex < instructions.length &&
        barcodeIndex + instructionsIndex < barcode.length;
        instructionsIndex++
      )
        if (instructions[instructionsIndex] === "?")
          instructions[instructionsIndex] =
            barcode[barcodeIndex + instructionsIndex];
        else if (
          barcode[barcodeIndex + instructionsIndex] !== "?" &&
          barcode[barcodeIndex + instructionsIndex] !==
            instructions[instructionsIndex]
        )
          continue cost;
    totalCost += cost;
    break;
  }
console.log(totalCost);
