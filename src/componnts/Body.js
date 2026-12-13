
import restaurants from "./utils/MockData";
import ResCard from "./ResCard";


const Body = () => {
  return (
    <>
      <h2 className="search">Search</h2>
      <div className="body">
        {restaurants.map((restaurant) => (
          <ResCard key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </>
  );
};

export default Body;
