import { useState } from "react";
import PlayerService from "../services/PlayerService";

function SearchPlayer() {

    const [playerId, setPlayerId] = useState("");
    const [player, setPlayer] = useState(null);
    const [error, setError] = useState("");

    const searchPlayer = () => {

        PlayerService.getPlayerById(playerId)

            .then((response) => {
                setPlayer(response.data);
                setError("");
            })

            .catch((err) => {
                setPlayer(null);

                if (err.response) {
                    setError(err.response.data);
                } else {
                    setError("Unable to connect to server");
                }
            });
    };

    return (

        <div className="container mt-5">

            <h2>Search Player</h2>

            <div className="input-group mb-3">

                <input
                    type="number"
                    className="form-control"
                    placeholder="Enter Player ID"
                    value={playerId}
                    onChange={(e) => setPlayerId(e.target.value)}
                />

                <button
                    className="btn btn-primary"
                    onClick={searchPlayer}
                >
                    Search
                </button>

            </div>

            {error &&

                <div className="alert alert-danger">
                    {error}
                </div>

            }

            {player &&

                <div className="card">

                    <div className="card-body">

                        <h4>{player.playerName}</h4>

                        <p><b>Jersey :</b> {player.jerseyNumber}</p>

                        <p><b>Role :</b> {player.role}</p>

                        <p><b>Matches :</b> {player.totalMatches}</p>

                        <p><b>Team :</b> {player.teamName}</p>

                        <p><b>Country :</b> {player.countryStateName}</p>

                        <p><b>Description :</b> {player.description}</p>

                    </div>

                </div>

            }

        </div>

    );
}

export default SearchPlayer;