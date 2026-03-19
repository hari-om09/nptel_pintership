function findMax(arr) {
    if (arr.length == 0) {
        return -1;
    }
    var max = -1;
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
var nums = [10, 20, 30, 40, 50];
console.log(findMax(nums));
