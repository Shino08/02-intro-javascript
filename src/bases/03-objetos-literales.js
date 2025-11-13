const persona = {
    nombre: 'Deiber',
    apellido: 'Vasquez',
    edad: 20,
    direccion: {
        ciudad: 'Ojo de agua',
        zip: 234532453,
        lat: 14.4646,
        lng: 34.45675,
    }
}

const persona2 = {...persona};
persona2.nombre = 'Jose';

console.log({persona});
console.log({persona2});
