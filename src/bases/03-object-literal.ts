interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
}

interface Address {
    postalCode: string;
    city: string;
}

const ironMan: Person = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        postalCode: '010101',
        city: 'cuenca'
    }
}

// const hulk: Person = {
//     firstName: 'Bruce',
//     lastName: 'Banner',
//     age: 40
// }

console.log(ironMan);
//const hulk = {... ironMan}; // operador spret se usa solo para clonar el obgeto principal
// const hulk = structuredClone(ironMan);

// hulk.firstName = 'Bruce';
// hulk.lastName = 'Baner';
// hulk.age = 40;
// hulk.address.city = 'Azogues';

// console.log(ironMan, hulk);