import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PlayerService from "../services/PlayerService";

function PlayerList() {

    const [players, setPlayers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadPlayers();
    }, []);

    const loadPlayers = () => {
        PlayerService.getAllPlayers()
            .then((response) => {
                setPlayers(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const deletePlayer = (id) => {

        if (window.confirm("Are you sure you want to delete this player?")) {

            PlayerService.deletePlayer(id)
                .then(() => {
                    alert("✅ Player Deleted Successfully");
                    loadPlayers();
                })
                .catch((error) => {
                    console.log(error);
                });

        }
    };

    return (

        <div className="container mt-5">

            <div className="card shadow-lg border-0">

                <div className="card-header bg-primary text-white">

                    <h3 className="mb-0">
                        🏏 Player List
                    </h3>

                </div>

                <div className="card-body">

                    <table className="table table-hover table-bordered align-middle text-center">

                        <thead className="table-dark">

                            <tr>
                                <th>ID</th>
                                <th>Player Name</th>
                                <th>Jersey</th>
                                <th>Role</th>
                                <th>Matches</th>
                                <th>Team</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {players.map((player) => (

                                <tr key={player.playerId}>

                                    <td>{player.playerId}</td>

                                    <td className="fw-bold">
                                        {player.playerName}
                                    </td>

                                    <td>
                                        <span className="badge bg-secondary fs-6">
                                            #{player.jerseyNumber}
                                        </span>
                                    </td>

                                    <td>
                                        <span className="badge bg-success">
                                            {player.role}
                                        </span>
                                    </td>

                                    <td>{player.totalMatches}</td>

                                    <td>{player.teamName}</td>

                                    <td>

                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() =>
                                                navigate(`/update-player/${player.playerId}`)
                                            }
                                        >
                                            ✏️ Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deletePlayer(player.playerId)}
                                        >
                                            🗑 Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );
}

export default PlayerList;