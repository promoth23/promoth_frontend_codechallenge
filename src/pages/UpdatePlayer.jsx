import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PlayerService from "../services/PlayerService";

function UpdatePlayer() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [player, setPlayer] = useState({
        playerName: "",
        jerseyNumber: "",
        role: "",
        totalMatches: "",
        teamName: "",
        countryStateName: "",
        description: ""
    });

    useEffect(() => {

        PlayerService.getPlayerById(id)
            .then((response) => {
                setPlayer(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, [id]);

    const handleChange = (e) => {

        setPlayer({
            ...player,
            [e.target.name]: e.target.value
        });

    };

    const updatePlayer = (e) => {

        e.preventDefault();

        PlayerService.updatePlayer(id, player)
            .then(() => {

                alert("Player Updated Successfully");

                navigate("/");

            })
            .catch((error) => {
                console.log(error);
            });

    };

    return (

        <div className="container mt-4">

            <h2>Update Player</h2>

            <form onSubmit={updatePlayer}>

                <input
                    className="form-control mb-3"
                    type="text"
                    name="playerName"
                    value={player.playerName}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="number"
                    name="jerseyNumber"
                    value={player.jerseyNumber}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="text"
                    name="role"
                    value={player.role}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="number"
                    name="totalMatches"
                    value={player.totalMatches}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="text"
                    name="teamName"
                    value={player.teamName}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    type="text"
                    name="countryStateName"
                    value={player.countryStateName}
                    onChange={handleChange}
                />

                <textarea
                    className="form-control mb-3"
                    name="description"
                    value={player.description}
                    onChange={handleChange}
                />

                <button className="btn btn-success">
                    Update Player
                </button>

            </form>

        </div>

    );

}

export default UpdatePlayer;