import { useState } from "react";
import PlayerService from "../services/PlayerService";

function AddPlayer() {

    const [player, setPlayer] = useState({
        playerName: "",
        jerseyNumber: "",
        role: "",
        totalMatches: "",
        teamName: "",
        countryStateName: "",
        description: ""
    });

    const handleChange = (e) => {
        setPlayer({
            ...player,
            [e.target.name]: e.target.value
        });
    };

    const savePlayer = (e) => {
        e.preventDefault();

        PlayerService.addPlayer(player)
            .then(() => {
                alert("Player Added Successfully");

                setPlayer({
                    playerName: "",
                    jerseyNumber: "",
                    role: "",
                    totalMatches: "",
                    teamName: "",
                    countryStateName: "",
                    description: ""
                });
            })
            .catch((error) => {
                console.log(error);
            });
    };

    return (
        <div className="container mt-4">

            <h2>Add Player</h2>

            <form onSubmit={savePlayer}>

                <input
                    className="form-control mb-3"
                    type="text"
                    name="playerName"
                    placeholder="Player Name"
                    value={player.playerName}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="number"
                    name="jerseyNumber"
                    placeholder="Jersey Number"
                    value={player.jerseyNumber}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="text"
                    name="role"
                    placeholder="Role"
                    value={player.role}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="number"
                    name="totalMatches"
                    placeholder="Total Matches"
                    value={player.totalMatches}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="text"
                    name="teamName"
                    placeholder="Team Name"
                    value={player.teamName}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="text"
                    name="countryStateName"
                    placeholder="Country / State"
                    value={player.countryStateName}
                    onChange={handleChange}
                />

                <textarea
                    className="form-control mb-3"
                    name="description"
                    placeholder="Description"
                    value={player.description}
                    onChange={handleChange}
                ></textarea>

                <button className="btn btn-success">
                    Add Player
                </button>

            </form>

        </div>
    );
}

export default AddPlayer;