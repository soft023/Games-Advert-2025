



export const imageCropper = (url:string) =>{ 
const mediaposition = url.indexOf('games/');
const target = url.slice(0,mediaposition);
const croppedImage = target + 'crop/600/400/' + url.slice(mediaposition);
return croppedImage;
}


