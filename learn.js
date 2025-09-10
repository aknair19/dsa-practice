// Find largest / smallest element in an array.

const arr = [1, 8, 7, 4, 6, 99];

function smallestElement(arr) {
  let num = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < num) num = arr[i];
  }

  return num;
}

console.log(smallestElement(arr));
