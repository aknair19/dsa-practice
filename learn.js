//Sort array without using built-in functions (bubble, insertion, selection, quick sort).

//brut force approach

function sortArray(arr) {
  let temp;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > arr[i + 1]) {
      temp = arr[i];
      arr[i] = arr[i + 1];
      arr[i + 1] = temp;
      i = -1;
    }
  }
  return arr;
}

console.log(sortArray([2, 3, 1, 4, 65, 76, 890]));
