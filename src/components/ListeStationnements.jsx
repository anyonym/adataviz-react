import { useState } from "react";
import Carte from "./Carte/Carte.jsx";

const ListeStationnements = ({ stationnementsPage }) => {
    const [stationnementSelectionne, setStationnementSelectionne] = useState(null);

    // Affichage de la carte en plein écran
    if (stationnementSelectionne) {
        return (
            <div className="carte-plein-ecran">
                <button
                    onClick={() => setStationnementSelectionne(null)}
                >
                    Retour à la liste
                </button>

                <Carte
                    stationnement={stationnementSelectionne}
                />
            </div>
        );
    }

    // Affichage de la liste des stationnements
    return (
        <div className="liste-stationnements">
            {stationnementsPage.map((stationnement) => (
                <Carte setStationnementSelectionne={setStationnementSelectionne}
                    key={stationnement.id}
                    stationnement={stationnement}
                />
            ))}
        </div>
    );
};

export default ListeStationnements;