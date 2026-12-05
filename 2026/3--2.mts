let input = `
#...#
.....
.....
.....
#...#
`;

input = `
#######
#######
#######
#######
#######
#######
#######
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
        let topRightRow = topLeftRow;
        topRightRow < map.length;
        topRightRow++
      )
        for (
          let topRightColumn = topLeftColumn + 1;
          topRightColumn < map[0].length;
          topRightColumn++
        )
          if (map[topRightRow][topRightColumn] === "#") {
            const distanceRow = topRightRow - topLeftRow;
            const distanceColumn = topRightColumn - topLeftColumn;
            const bottomRightRow = topRightRow + distanceColumn;
            const bottomRightColumn = topRightColumn - distanceRow;
            const bottomLeftRow = topLeftRow + distanceColumn;
            const bottomLeftColumn = topLeftColumn - distanceRow;
            if (
              bottomRightRow < map.length &&
              0 <= bottomRightColumn &&
              map[bottomRightRow][bottomRightColumn] === "#" &&
              bottomLeftRow < map.length &&
              0 <= bottomLeftColumn &&
              map[bottomLeftRow][bottomLeftColumn] === "#"
            )
              squares++;
          }
console.log(squares);
