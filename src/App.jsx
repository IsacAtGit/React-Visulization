import MovieCard from "./components/MovieCard";
import { FixedSizeList as List } from "react-window";
import "./App.css";

const MOVIES = Array.from({ length: 100 }, (_, index) => {
  const id = index + 1;

  return {
    id,
    title: `Movie Title ${id}`,
    year: 1990 + (id % 35),
    rating: (6 + (id % 40) / 10).toFixed(1),
  };
});

const COLUMN_COUNT = 3;
const ROW_HEIGHT = 580;

const Row = ({ index, style }) => {
  const startIndex = index * COLUMN_COUNT;

  const movies = MOVIES.slice(
    startIndex,
    startIndex + COLUMN_COUNT
  );

  return (
    <div
      style={{
        ...style,
        height: style.height - 20, // creates vertical gap
        paddingBottom: "20px",
        boxSizing: "border-box",
      }}
    >
      <main className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </main>
    </div>
  );
};

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Movie catalog</h1>

        <p>
          {MOVIES.length} cards · 3 per row · virtualization enabled
        </p>
      </header>

      <List
        height={window.innerHeight - 140}
        itemCount={Math.ceil(MOVIES.length / COLUMN_COUNT)}
        itemSize={ROW_HEIGHT}
        width={"100%"}
      >
        {Row}
      </List>
    </div>
  );
}

export default App;