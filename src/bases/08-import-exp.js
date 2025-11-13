import  heroes  from '../data/heroes.js';

export const getHeroById = (id) => {
    return heroes.find((heroe) => heroe.id === id );
}

// console.log(getHeroById(2));

export const getHeroByOwner = (owner) => heroes.filter((heroe) => heroe.owner === owner );

// console.log(getHeroByOwner('DC'));
