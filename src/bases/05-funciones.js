const saludar = (nombre) =>{
    return `Hola, ${nombre}`;
}
const saludar2 = (nombre) => `Hola, ${nombre}`;
const saludar3 = () => 'Hola mundo';

console.log(saludar('Goku'));
console.log(saludar2('Jose'));
console.log(saludar3());

const getUser = () => ({
    uuid: 'ABC123',
    username: 'joseAdmin'
})

const user = getUser();
console.log(user);

//Tarea

const getUsusarioActivo = (nombre) =>({
    uuid: 'ABC456',
    username: nombre,
})

const userActivo = getUsusarioActivo('Deiber');
console.log(userActivo);

