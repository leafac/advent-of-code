let input = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;

input = ``;

const ids = input.trim().split("\n").map(Number);
const idsWithCounts = new Map<number, number>();
for (const id of ids) idsWithCounts.set(id, (idsWithCounts.get(id) ?? 0) + 1);
const sortedIdsWithCounts = [...idsWithCounts.entries()].sort(
  ([idA, idCountA], [idB, idCountB]) => idCountA - idCountB,
);
let product = 1;
for (const [id, idCount] of sortedIdsWithCounts.slice(0, 3)) product *= id;
console.log(product);
