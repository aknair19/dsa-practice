// Rotate an array (left/right rotation by k steps).
// Input rotateRight([1,2,3,4,5,6,7],2)  output will be [6,7,1,2,3,4,5]
// Input rotateLeft([1,2,3,4,5,6,7],2)  output will be [3,4,5,6,7,1,2]

//rotate right
// function rotateRight(arr, k) {
//   n = arr.length;

//   k = k % n;

//   //take the k elements

//   for (let step = 0; step < k; step++) {
//     //first take last element
//     let last = arr[n - 1];
//     //shift everything right
//     for (let i = n - 1; i > 0; i--) {
//       arr[i] = arr[i - 1];
//     }
//     //put last element at first
//     arr[0] = last;
//   }
//   return arr;
// }
// const arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(rotateRight(arr, 2));

const arr = [1, 2, 3, 4, 5, 6, 7];
// Input rotateLeft([1,2,3,4,5,6,7],2)  output will be [3,4,5,6,7,1,2]
function rotateLeft(arr, k) {
  n = arr.length;
  k = k % n;

  for (let step = 0; step < k; step++) {
    let first = arr[0];
    for (let i = 0; i < n - 1; i++) {
      arr[i] = arr[i + 1];
    }
    arr[n - 1] = first;
  }
  return arr;
}

console.log(rotateLeft(arr, 2));
