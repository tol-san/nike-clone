import { act, useState } from "react";
import logo from "../../assets/icons/nike.svg";
import MegaMenu from "./MegaMenu";
import menu from "./menu";
import Container from "../layout/Container";
import Icon from "../ui/Icon";
import SearchBar from "../ui/SearchBar";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, Search, ShoppingBag } from "lucide-react";

const MainNavigation = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  return (
    <div className=" relative bg-nike-white">
      <Container>
        <div className=" flex justify-between items-center ">
          <div>
            <a href="#">
              <img src={logo} alt="" className=" -my-2" />
            </a>
          </div>
          <nav>
            <ul className=" flex text-[16px] font-medium  text-gray-800  tracking-wide">
              {Object.keys(menu).map((key) => (
                <li
                  className="p-3"
                  key={key}
                  onMouseEnter={() => setActiveMenu(key)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <a
                    className=" capitalize border-b-2 pb-2 border-transparent hover:border-nike-gray-900 font-medium"
                    href="#"
                  >
                    {key}
                  </a>
                  {activeMenu === key && (
                    <AnimatePresence>
                      <MegaMenu key={activeMenu} data={menu[activeMenu]} />
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex space-x-2 text-gray-700">
            <SearchBar />
            <div className="lg:hidden">
              <Icon>
                <Search size={22} strokeWidth={1.8} />
              </Icon>
            </div>
            <Icon>
              <Heart size={22} strokeWidth={1.8} />
            </Icon>
            <Icon>
              <ShoppingBag size={22} strokeWidth={1.8} />
            </Icon>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MainNavigation;
