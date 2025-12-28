import logo from "../../assets/icons/nike.svg";
import { navData } from "../../data/spotlightNavigationData";
import { products } from "../../pages/spotlightData";

const SpotlightSection = ({ data = products }) => {
  return (
    <section>
      <div className=" my-24 text-center ">
        <h1 className=" uppercase font-[Impact] text-7xl font-bold mb-2  tracking-wide ">
          SPOTLIGHT
        </h1>
        <p className=" text-[16px] font-medium">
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

      <section className=" flex flex-col py-6 items-center">
        <span className="mb-2">
          <img src={logo} alt="" className="w-14 h-14 mb-4" />
        </span>
        <ul className=" flex text-lg font-medium  mb-26 space-x-4">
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

      <ul className="flex mb-28 text-[16px] font-bold justify-between text-nike-black max-w-4xl mx-auto px-5 group">
        {navData.map(({ id, title, items }) => (
          <li key={id} className="w-1/4">
            <div className="max-h-48 overflow-hidden group-hover:max-h-[999px] transition-all duration-300">
              <h4 className=" mb-8 text-lg text-black/80 ">{title}</h4>
              <ul className="">
                {items.map((item, idx) => (
                  <li className="mb-3" key={idx}>
                    <a
                      href=""
                      className="inline-block text-nike-gray-500 hover:text-nike-black hover:font-semibold transition-colors duration-150"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SpotlightSection;
