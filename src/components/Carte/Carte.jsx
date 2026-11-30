import Minicarte from "../Minicarte.jsx";

function Carte({ stationnement }) {
    return (        
    <article
        className="carte-stationnement"
        >
        <h2>{stationnement.commune}</h2>

        <p>Quartier : {stationnement.quartier}</p>

        <p>
            Places disponibles : {stationnement.nombrePlaces}
        </p>

        <Minicarte
            coordonnees={stationnement.geoPoint2d}
        />
    </article>
    )
}

export default Carte