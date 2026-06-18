import { useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import SearchResults from "../components/SearchResults/SearchResults";
import useFetch from "../hooks/useFetch";
import { Main, Title, Message, RetryButton } from "./Home.styles";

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
    <Main>
      <Title>Biblioteca Musical</Title>

      <SearchBar onSearch={handleSearch} />

      {loading && <Message>Cargando...</Message>}

      {error && (
        <div>
          <Message $type="error">
            Hubo un problema al cargar los datos. Intenta nuevamente.
          </Message>
          <RetryButton onClick={refetch}>Reintentar</RetryButton>
        </div>
      )}

      {!loading && !error && songs.length > 0 && (
        <SearchResults songs={songs} />
      )}

      {!loading && !error && songs.length === 0 && (
        <Message>No se encontraron resultados.</Message>
      )}
    </Main>
  );
}

export default Home;