import { useState } from "react";
import logo from "../../assets/icons/nike.svg";
import MegaMenu from "./MegaMenu";

const MainNavigation = () => {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div>
      <div className=" flex justify-between items-center">
        <div>
          <a href="#">
            <img src={logo} alt="" className=" -my-1.5" />
          </a>
        </div>
        <nav>
          <ul className=" flex text-[16px] font-semibold space-x-6 text-nike-gray-900 tracking-wide">
            <li>
              <a
                className=" border-b-2 pb-1 border-white hover:border-nike-gray-900 transition duration-75 ease-in"
                href="#"
                onMouseEnter={() => setOpenMenu(true)}
                onMouseLeave={() => setOpenMenu(false)}
              >
                Men
              </a>
            </li>
            <li>
              <a
                className=" border-b-2 pb-1 border-white hover:border-nike-gray-900 transition duration-75 ease-in"
                href="#"
              >
                Women
              </a>
            </li>
            <li>
              <a
                className=" border-b-2 pb-1 border-white hover:border-nike-gray-900 transition duration-75 ease-in"
                href="#"
              >
                Kids
              </a>
            </li>
            <li>
              <a
                className=" border-b-2 pb-1 border-white hover:border-nike-gray-900 transition duration-75 ease-in"
                href="#"
              >
                Jordan
              </a>
            </li>
            <li>
              <a
                className=" border-b-2 pb-1 border-white hover:border-nike-gray-900 transition duration-75 ease-in"
                href="#"
              >
                Sport
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex">
          <div>Search</div>
          <div>Icons</div>
        </div>
      </div>
      {openMenu && <MegaMenu mouseHover={openMenu}/>}
    </div>
  );
};

export default MainNavigation;
