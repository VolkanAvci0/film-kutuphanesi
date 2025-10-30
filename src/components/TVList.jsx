import TVCard from './TVCard.jsx';

const TVList = ({ shows, dispatch }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {shows.map(show => (
        <TVCard key={show.id} show={show} dispatch={dispatch} />
      ))}
    </div>
  );
};

export default TVList;
