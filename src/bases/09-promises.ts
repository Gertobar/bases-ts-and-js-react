const mypromise = new Promise<number>((resolve, reject) => {
    setTimeout(() => {
        //!YO QUIERO MI DINERO!!
        //resolve(100);
        reject('se fugo')
    }, 3000);
});

mypromise.then((myMoney)=>{
    console.log(`tengo mi dinero ${myMoney}`)
}).catch(reason => {
    console.warn(reason);
}).finally(() => {
    console.log('ya los perdiste')
})