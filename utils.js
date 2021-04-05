// This code is not mine, but made of stackOverflow answers

// take evey nth element
// from: https://stackoverflow.com/questions/33482812/javascript-take-every-nth-element-of-array
Array.prototype.take = function(n) {
    if (!Number(n) && n !== 0) {
      throw new TypeError(`Array.take requires passing in a number.  Passed in ${typeof n}`);
    } else if (n <= 0) {
      throw new RangeError(`Array.take requires a number greater than 0.  Passed in ${n}`);
    }
  
    const selectedIndicesLength = Math.floor(this.length / n);
    return [...Array(selectedIndicesLength)].map((item, index) => this[index * n + 1]);
  };



// Sorting-by-every-nth-element-in-javascript
// from: https://stackoverflow.com/questions/18053536/sorting-by-every-nth-element-in-javascript
var groupSize = 3;
var arr = [
  "banana",
  " - shake",
  " - chips",
  "apple",
  " - juice",
  " - sauce",
  "coconut",
  " - curry",
  " - water",
];
function SortingGroups(arr, groupSize){
    var newArr = [];
    while ((sec = arr.splice(0, groupSize)).length > 0) {
    newArr.push(sec);
    }
    newArr.sort();
    arr = [];
    for (var i in newArr) {
    for (var j in newArr[i]) {
        arr.push(newArr[i][j]);
    }
    }
    return newArr

}

