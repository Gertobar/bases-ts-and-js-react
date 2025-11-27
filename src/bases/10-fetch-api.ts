import type { Giphyrandonrespons, Gif } from "../data/jiphy.response";
const API_KEY = 'kLEYW1Yt1zroyom6jt7nTB065rIrTBOE';

const myRquest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
);

const createImageInsideDOM = (url: string) => {
    const imageElement = document.createElement('img');
    imageElement.src = url;
    document.body.append(imageElement);
};

myRquest
    .then((response) => response.json())
    .then(({ data }: Giphyrandonrespons) => {

        const imageUrl = data.images.original.url;
        createImageInsideDOM(imageUrl);

    })
    .catch((err) => {
        console.error(err);
    });