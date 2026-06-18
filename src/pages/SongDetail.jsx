import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import {
  Main,
  BackLink,
  DetailCard,
  DetailImage,
  DetailTitle,
  DetailText,
  Message,
  RetryButton,
} from "./SongDetail.styles";

function SongDetail() {
  const { id } = useParams();

  const url = `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${id}`;

  const { data, loading, error, refetch } = useFetch(url);

  const album = data?.album?.[0];

  return (
    <Main>
      <BackLink to="/">Volver al inicio</BackLink>

      {loading && <Message>Cargando detalles...</Message>}

      {error && (
        <div>
          <Message $type="error">
            Hubo un problema al cargar los detalles. Intenta nuevamente.
          </Message>
          <RetryButton onClick={refetch}>Reintentar</RetryButton>
        </div>
      )}

      {!loading && !error && album && (
        <DetailCard>
          {album.strAlbumThumb && (
            <DetailImage src={album.strAlbumThumb} alt={album.strAlbum} />
          )}

          <DetailTitle>{album.strAlbum}</DetailTitle>

          <DetailText>
            <strong>Artista:</strong> {album.strArtist}
          </DetailText>

          <DetailText>
            <strong>Álbum:</strong> {album.strAlbum}
          </DetailText>

          <DetailText>
            <strong>Año de lanzamiento:</strong> {album.intYearReleased}
          </DetailText>

          {album.strGenre && (
            <DetailText>
              <strong>Género:</strong> {album.strGenre}
            </DetailText>
          )}

          {album.strDescriptionEN && (
            <DetailText>
              <strong>Descripción:</strong> {album.strDescriptionEN}
            </DetailText>
          )}
        </DetailCard>
      )}

      {!loading && !error && !album && (
        <Message>No se encontraron detalles para este álbum.</Message>
      )}
    </Main>
  );
}

export default SongDetail;