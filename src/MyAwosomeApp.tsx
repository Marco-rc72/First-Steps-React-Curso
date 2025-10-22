import type { CSSProperties } from "react";

const firstName = 'Marco Antonio !!!';
const lastName = 'Rocha Cauich'

const favoriteGames = ['GTA V', 'Halo Reach', 'Roblox']
const isActive = true;

const address = {
    zipCode: 'ABC-123',
    country: 'México',
};

const myStyles: CSSProperties = {
    backgroundColor: 'cyan',
    borderRadius: 20,
    padding: 10,
    marginTop: 30,
}



export function MyAwesomeApp() {

    return (
        <>
            <h1>{firstName}</h1>
            <h3>{lastName}</h3>

            <p>{favoriteGames.join(', ')}</p>
            <p>{2 + 2}</p>

            <h1>{isActive ? 'Activo' : 'No Activo'}</h1>

            <p style={myStyles}>{JSON.stringify(address)}</p>
        </>
    );
}