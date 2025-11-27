const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman',
};

const { key, name: ironmanName, age } = person;

// declaracion javascript tradicional
// const name = person.name;
// const age = person.age;
// const key = person.key

console.log({ ironmanName, key, age });

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = (hero: Hero) => {
    const { name, age, key, rank = 'sin rango' } = hero;

    return {
        keyName: key,
        user: {
            name,
            age,
        },
        rank: rank,
    }
}

const {
    keyName,
    rank,
    user,
    // user: {name}
} = useContext(person);
const { name } = user;

console.log(name, keyName, rank);