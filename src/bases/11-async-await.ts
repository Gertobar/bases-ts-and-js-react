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


const getRandomGifUrl = async(): Promise<string> => {
    const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
    );
    const {data} = await response.json() as Giphyrandonrespons;
    return data.images.original.url;
}

getRandomGifUrl().then(url => createImageInsideDOM(url));