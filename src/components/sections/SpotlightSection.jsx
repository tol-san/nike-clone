import logo from "../../assets/icons/nike.svg";

const SpotlightSection = ({ data }) => {
  return (
    <section>
      <div className=" my-24 text-center">
        <h1 className=" uppercase font-[Impact] text-7xl font-bold mb-1">
          SPOTLIGHT
        </h1>
        <p className=" text-[16px] ">
          Classic silhouettes and cutting-edge innovation to build your game
          from the ground up.
        </p>
      </div>
      <ul className=" grid grid-cols-3 lg:grid-cols-8 md:grid-cols-4 text-center font-bold text-xs max-w-4xl mx-auto">
        {data.map((m) => (
          <li key={m.id}>
            <a href="" className="flex flex-col items-center mx-1 mb-15">
              <img className=" w-18 h-18 " src={m.imageUrl} alt={m.name} />
              <p>{m.name}</p>
            </a>
          </li>
        ))}
      </ul>

      <section className=" flex flex-col items-center ">
        <span className="mb-2"><img src={logo} alt="" /></span>
        <ul className=" flex text-lg font-medium space-x-4">
          <li>
            <a href="#">Find a Store</a>
          </li>
          <li>
            <a href="#">Help</a>
          </li>
          <li>
            <a href="#">Join Us</a>
          </li>
          <li>
            <a href="#">Sign In</a>
          </li>
        </ul>
      </section>
    </section>
  );
};

export default SpotlightSection;