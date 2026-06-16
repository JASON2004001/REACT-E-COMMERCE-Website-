const Card = ({
  title,
  brand,
  description,
  discountPercentage,
  images,
  price,
  rating,
}) => {
  
  const priceInRupees = (price * 83).toFixed(0);

  return (
    <div className="border h-100 p-4 m-4 flex flex-col justify-between">
      <h1 className="text-xl font-bold mb-4">{title}</h1>
      <img className="h-50 mb-2" src={images[0]} alt={title} />
      <h3 className="text-pink-800">{brand}</h3>
      <h6 className="text-xs">{description}</h6>

      <div className="flex justify-between mt-2">
        <h2 className="bg-blue-700 text-white px-2 py-1 rounded">
          ₹{priceInRupees}
        </h2>
        <h6 className="text-green-600">Rating: {rating}</h6>
      </div>

      <h6 className="text-red-600 mt-2">
        Discount: {discountPercentage}%
      </h6>
    </div>
  );
};

export default Card;
