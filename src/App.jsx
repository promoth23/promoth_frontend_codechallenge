import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import PlayerList from "./pages/PlayerList";
import AddPlayer from "./pages/AddPlayer";
import SearchPlayer from "./pages/SearchPlayer";
import UpdatePlayer from "./pages/UpdatePlayer";   // <-- Add this import

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route path="/" element={<PlayerList />} />

        <Route path="/add-player" element={<AddPlayer />} />

        <Route path="/search-player" element={<SearchPlayer />} />

        <Route
          path="/update-player/:id"
          element={<UpdatePlayer />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;