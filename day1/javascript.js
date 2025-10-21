// let numbers = [10, 25, 7, 40, 15, 70, 80, 90, 50];

// function name(params) {
//   let max = params[0];
//   for (let i = 0; i < numbers.length; i++) {
//     if (max < params[i]) {
//       max = params[i];
//     }
//   }
//   return max;
// }
// let praim = name(numbers);
// console.log(praim);

// let nums = [5, 10, 15, 20];

// // Мұнда функция жаз
// function findMax(arr) {
//   let max = 0;
//   for (let i = 1; i < arr.length; i++) {
//     max= max + arr[i];
//   }
//   let avg = max / arr.length;
//   return avg;
// }
// let average = findMax(nums);
// console.log(average); // 12.5

// let arr = [3, 6, 9, 12, 15];

// function sumArray(array) {
//   let sum = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 === 0) {
//       sum += array[i];
//     }
//   }
//   return sum;
// }

// let total = sumArray(arr);
// console.log("Total sum:", total); // Total sum: 45

// let products = [
//   { name: "Нан", price: 200, inStock: true },
//   { name: "Сүт", price: 300, inStock: false },
//   { name: "Ет", price: 2500, inStock: true },
// ];

// function getInStockProducts(products) {
//   let Products = 0;
//   for (let i = 0; i < products.length; i++) {
//     if (products[i].inStock === true) {
//       Products += products[i].price;
//     }
//   }
//   return Products;
// }
// let totalPrice = getInStockProducts(products);
// console.log("Total price of in-stock products:", totalPrice); // Total price of in-stock products: 2700


let products = [
  { name: "Нан", price: 200, inStock: true },
  { name: "Сүт", price: 300, inStock: false },
  { name: "Ет", price: 2500, inStock: true }
];

// let totalPrice = products.filter(function(sane){
//   return sane.inStock === true;
// })
// .reduce(function(sum, name){
//   return sum + name.price;
// }, 0);

// console.log("Total price of in-stock products:", totalPrice); // Total price of in-stock products: 2700
function getInStockProducts(products) {
  let Products = 0; 
  for (let i = 0; i < products.length; i++) {
    if (products[i].inStock === true) {
      Products += products[i].price;
    }
  }
  return Products;
} 
let totalPrice = getInStockProducts(products);
console.log("Total price of in-stock products:", totalPrice); // Total price of in-stock products: 2700