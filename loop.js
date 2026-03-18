let arr1 = [3, 7, 2, 9, 4, 10];
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > 5) {
//     console.log(arr[i]);

//     break;
//   }
//   // console.log(arr[i]);
// }
// let arr2 = ["apple", "banana", "cat", "dog"];
// for (let i = 0; i < arr2.length; i++) {
//   if (arr2[i].length > 5) {
//     console.log("Found");

//     break;
//   }
//   // console.log(arr[i]);
// }
// for (let item of arr1) {
//   if (item > 5) {
//     console.log(item);

//     break;
//   }
// }
// let arr3 = ["green", "blue", "red"];
// arr3.forEach((item, index) => {
//   console.log(index, " ", item);
// });
let arr4 = [1, 3, 8, 11, 9];
let count = 0;
for (let i = 0; i < arr4.length; i++) {
  if (arr4[i] % 2 == 0) {
    // res = "has even";
    count++;
    break;
  }
}
if ((count == 1)) {
  console.log("has even");
} else {
  console.log("no even");
}
