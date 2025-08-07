let listScoreStudent: number[] = [
  8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3,
];
function average(listScoreStudent: number[]): number {
  let sum: number = 0;
  for (const score of listScoreStudent) {
    sum += score;
  }

  return sum / listScoreStudent.length;
}
let result: number = average(listScoreStudent);

console.log(result.toFixed(2));
