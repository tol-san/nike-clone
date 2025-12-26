
const HeroLargVdo = ({ vdo }) => {
  return (
    <div>
      <video
        autoPlay
        loop
        muted
        src={vdo}
        className=" w-screen aspect-6/7 md:aspect-auto object-cover md:object-contain"
      ></video>
    </div>
  );
};

export default HeroLargVdo;
