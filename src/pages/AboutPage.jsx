import scaleImg from "./scale.png";

const AboutPage = () => {
  return (
    <div className="my-10 px-6">
      <h2 className="text-2xl font-bold mb-4">About</h2>
      <img
        src={scaleImg}
        alt="About Gift Galore"
        className="w-full h-96 object-contain border rounded"
      />
    </div>
  );
};

export default AboutPage;
