const myArray: number[] = [1, 2, 3, 4, 5, 6, 7];
//const myArray: (number| string)[] = [1,2,3,4,5,6,7]; // array con diferentes valores solo usar en casos especiales

myArray.push(8);
myArray.push(9);

// const myArray2 = [... myArray]; // usaer con el spret solo si no es un arreglo de objetos

const myArray2 = structuredClone(myArray);

myArray2.push(10);

console.log(myArray, myArray2);

// for (const myNumber of myArray) {
//     console.log(myNumber + 10);
// }