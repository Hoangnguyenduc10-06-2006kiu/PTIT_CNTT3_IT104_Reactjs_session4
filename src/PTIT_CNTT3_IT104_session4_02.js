var listScoreStudent = [
    8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3,
];
function average(listScoreStudent) {
    var sum = 0;
    for (var _i = 0, listScoreStudent_1 = listScoreStudent; _i < listScoreStudent_1.length; _i++) {
        var score = listScoreStudent_1[_i];
        sum += score;
    }
    return sum / listScoreStudent.length;
}
var result = average(listScoreStudent);
console.log(result.toFixed(2));
