import Song from "../Song/Song";

function SearchResults({ songs }) {
  return (
    <section className="search-results">
      {songs.map((song) => (
        <Song key={song.id} song={song} />
      ))}
    </section>
  );
}

export default SearchResults;