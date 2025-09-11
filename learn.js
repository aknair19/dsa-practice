//Move all zeros to end (while maintaining order).
//was asked at an interview (CUBE.ms)
//[0,2,3,4,6,0,1]     output= [2,3,4,5,1,0,0]

function shiftZeroToRight(arr) {
  let x = 0;
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    if (arr[i] !== 0) {
      arr[x] = arr[i];
      x++;
    }
  }
  while (x < n) {
    arr[x] = 0;
    x++;
  }
  return arr;
}

console.log(shiftZeroToRight([1, 0, 7, 88, 0, 7, 0]));
