function SplitAndSortArray(params) {
    const matrix = [[1,2,3], [4,5,6], [7,8,9]]
    const flatArr = matrix.flat().sort()
    return flatArr
}
const matrix1 = [[1,2,3], [4,5,6], [7,8,9]]
console.log("Example 1:", SplitAndSortArray(matrix1));

const matrix2 = [[1,2,3], [8,9,4], [7,6,5]]
console.log("Example 2:", SplitAndSortArray(matrix2));
