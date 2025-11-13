
const getImagen = async () =>{
    const apiKey = 'KboymHOf1xWBtFU3nuW3cjva58RF2mm4';
    const resp = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${apiKey}`);
    const {data} = await resp.json();
    const {embed_url} = data;
    
    const img = document.createElement('img');
        img.src = embed_url;
        
        document.body.append(img);

    console.log(embed_url);
}

getImagen();
