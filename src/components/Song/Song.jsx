import { Link } from "react-router-dom";

function Song({ song }) {
  return (
    <article className="song-card">
      {song.image && (
        <img src={song.image} alt={song.title} className="song-image" />
      )}

      <h2>{song.title}</h2>

      <p>
        <strong>Artista:</strong> {song.artist}
      </p>

      <p>
        <strong>Álbum:</strong> {song.album}
      </p>

      {song.year && (
        <p>
          <strong>Año:</strong> {song.year}
        </p>
      )}

      <Link to={`/song/${song.id}`}>Ver detalles</Link>
    </article>
  );
}

export default Song;