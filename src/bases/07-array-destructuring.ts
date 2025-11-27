const characterNames = ['Broly', 'Gohan', 'Chaos'];

const [, , p3] = characterNames;

console.log(p3);

const returnArrayFn = () => {
    return ['ABS', 123] as const;
};

const [letters, numbers] = returnArrayFn();

console.log(letters, numbers);

const useState = (setVal: string) => {

    const setName = (newVal: string) => {
        console.log(newVal)
    }
    return [setVal, setName] as const;
}

const [name, setName] = useState('goku');

console.log(name);
setName('vegueta');