const ResCard = ({ resData }) => {
  const {
    name,
    cuisines,
    rating,
    costForTwo,
    currency,
    deliveryTimeMins,
    imageUrl,
  } = resData;

  return (
    <div className="rescard">
      <img
        className="res-logo"
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
        src={imageUrl || FALLBACK_IMAGE}
        alt={name}
        onError={(e) => {
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <h3 className="res-name">{name}</h3>
      <p className="res-cuisine">{cuisines.join(", ")}</p>
      <p className="res-rating">★ {rating}</p>
      <p className="res-cost">
        {currency}
        {costForTwo} FOR TWO
      </p>
      <p className="res-time">{deliveryTimeMins} mins</p>
    </div>
  );
};

export default ResCard;