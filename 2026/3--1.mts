let input = `
#...#
.....
.....
.....
#...#
`;

input = `
#####
#####
#####
#####
#####
`;

const map = input
  .trim()
  .split("\n")
  .map((line) => line.split(""));

let squares = 0;
for (let topLeftRow = 0; topLeftRow < map.length; topLeftRow++)
  for (let topLeftColumn = 0; topLeftColumn < map[0].length; topLeftColumn++)
    if (map[topLeftRow][topLeftColumn] === "#")
      for (
        let topRightColumn = topLeftColumn + 1;
        topRightColumn < map[0].length;
        topRightColumn++
      )
        if (map[topLeftRow][topRightColumn] === "#") {
          const size = topRightColumn - topLeftColumn;
          if (
            topLeftRow + size < map.length &&
            map[topLeftRow + size][topLeftColumn] === "#" &&
            map[topLeftRow + size][topRightColumn] === "#"
          )
            squares++;
        }
console.log(squares);
