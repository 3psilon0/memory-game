export const preloadAudio = (src) => {
    return new Promise((resolve, reject) => {
        const audio = new Audio();
        audio.src = src;
        audio.loop = true;
        audio.volume = 0.25

        audio.oncanplaythrough = () => resolve(audio);
        audio.onerror = (err) => reject(err);
    })
}

export const preloadimage = (src) => {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.src = src;
        image.onload = () => resolve(image);
        image.onerror = (err) => reject(err);
    })
}