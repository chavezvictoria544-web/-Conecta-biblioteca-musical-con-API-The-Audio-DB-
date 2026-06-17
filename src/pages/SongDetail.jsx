import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function SongDetail() {
  const { id } = useParams();

  const url = `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${id}`;

  const { data, loading, error, refetch } = useFetch(url);

  const album = data?.album?.[0];

  return (
    <main>
      <Link to="/">Volver al inicio</Link>

      {loading && <p>Cargando detalles...</p>}

      {error && (
        <div>
          <p>Hubo un problema al cargar los detalles. Intenta nuevamente.</p>
          <button onClick={refetch}>Reintentar</button>
        </div>
      )}

      {!loading && !error && album && (
        <section className="song-detail">
          {album.strAlbumThumb && (
            <img
              src={album.strAlbumThumb}
              alt={album.strAlbum}
              className="detail-image"
            />
          )}

          <h1>{album.strAlbum}</h1>

          <p>
            <strong>Artista:</strong> {album.strArtist}
          </p>

          <p>
            <strong>Álbum:</strong> {album.strAlbum}
          </p>

          <p>
            <strong>Año de lanzamiento:</strong> {album.intYearReleased}
          </p>

          {album.strGenre && (
            <p>
              <strong>Género:</strong> {album.strGenre}
            </p>
          )}

          {album.strDescriptionEN && (
            <p>
              <strong>Descripción:</strong> {album.strDescriptionEN}
            </p>
          )}
        </section>
      )}

      {!loading && !error && !album && (
        <p>No se encontraron detalles para este álbum.</p>
      )}
    </main>
  );
}

export default SongDetail;