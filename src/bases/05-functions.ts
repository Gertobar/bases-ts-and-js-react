function greet(name: string): string{
    return `hola ${name}`
}

const greet2 = (name: string) => `hola ${name}`;


const message = greet('Vegueta');
const message2 = greet2('Goten');

console.log(message, message2);

interface User {
    uid: string,
    username: string,
};

function getUser(): User {
    return {
        uid: 'CDE-456',
        username: 'Patito23',

    }
};

const getUser2 = () =>  ({
        uid: 'FGH-456',
        username: 'Perrito23',

    });

const user = getUser();
const user2 = getUser2();

console.log(user, user2);

const myNumbers: number[] = [1,2,3,4,5,6,7];

// myNumbers.forEach(
//     function (value) {
//         console.log({value})
//     } // funcion tradicional.
// )
myNumbers.forEach((value) => {
        console.log({value});
    }
);

myNumbers.forEach(console.log);