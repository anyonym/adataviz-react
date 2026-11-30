import Minicarte from "../Minicarte.jsx";

function Carte({ stationnement, setStationnementSelectionne }) {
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
        <button 
            onClick={() => {
                console.log("event");                        
            setStationnementSelectionne(stationnement)
            }}>
                +
        </button>
    </article>
    )
}

export default Carte