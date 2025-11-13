const persona = {
    nombre: 'Deiber',
    apellido: 'Vasquez',
    edad: 20,
    clave: '123'
}

const {nombre, apellido, edad} = persona;

console.log(nombre);
console.log(apellido);
console.log(edad);

const useContext = ({clave, nombre, edad, rango = 'Capitan'}) => {

    return {
        nombreClave : clave,
        anios: edad,
        latlng: {
            lat: 14.8765,
            lng: -23442
        }
    }
}

const {nombreClave, anios, latlng: {lat, lng}} = useContext(persona);

console.log(nombreClave, anios);
console.log(lat, lng);
