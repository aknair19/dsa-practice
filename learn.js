//Reverse an array without using extra space.

const arr = [19, 3, 6, 4, 3];

function reverseArr(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }

  return arr;
}
console.log(reverseArr(arr));
