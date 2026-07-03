import axios from "axios";

const BASE_URL = "http://localhost:8080/api/players";

class PlayerService {

    getAllPlayers() {
        return axios.get(BASE_URL);
    }

    getPlayerById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }

    addPlayer(player) {
        return axios.post(BASE_URL, player);
    }

    updatePlayer(id, player) {
        return axios.put(`${BASE_URL}/${id}`, player);
    }

    deletePlayer(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }
}

export default new PlayerService();