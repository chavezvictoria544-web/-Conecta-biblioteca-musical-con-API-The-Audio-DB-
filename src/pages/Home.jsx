import { useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import SearchResults from "../components/SearchResults/SearchResults";
import useFetch from "../hooks/useFetch";

function Home() {
  const [artist, setArtist] = useState("Coldplay");

  const artistFormatted = encodeURIComponent(artist);
const url = `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${artistFormatted}`;

  const { data, loading, error, refetch } = useFetch(url);

  const albums = data?.album || [];

  const songs = albums.map((album) => {
    return {
      id: album.idAlbum,
      title: album.strAlbum,
      artist: album.strArtist,
      album: album.strAlbum,
      year: album.intYearReleased,
      image: album.strAlbumThumb,
    };
  });

  const handleSearch = (searchTerm) => {
    setArtist(searchTerm);
  };

  return (
    <main>
      <h1>Biblioteca Musical</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Cargando...</p>}

      {error && (
        <div>
          <p>Hubo un problema al cargar los datos. Intenta nuevamente.</p>
          <button onClick={refetch}>Reintentar</button>
        </div>
      )}

      {!loading && !error && songs.length > 0 && (
        <SearchResults songs={songs} />
      )}

      {!loading && !error && songs.length === 0 && (
        <p>No se encontraron resultados.</p>
      )}
    </main>
  );
}

export default Home;