import jordan from "../../assets/icons/jordan.svg";
import converse from "../../assets/icons/converse.svg";
import Icon from "../ui/Icon";
import Container from '../layout/Container'
const TopNavigation = () => {
  return (
    <div className=" py-1.5 bg-nike-gray-200 hidden lg:block">
        <Container>
          <div className="flex justify-between items-center">
            <nav>
              <ul className="flex items-center ">
                <li>
                  <a
                    className=" w-6 h-6 inline-flex justify-center items-center mr-6"
                    href="#"
                  >
                    <img
                      src={jordan}
                      alt=""
                      className=" w-full h-full object-contain"
                    />
                  </a>
                </li>
                <li>
                  <a
                    className=" w-6 h-6  inline-flex justify-center items-center"
                    href="#"
                  >
                    <img
                      src={converse}
                      alt=""
                      className=" w-full h-full object-contain"
                    />
                  </a>
                </li>
              </ul>
            </nav>
            <nav className="">
              <ul className=" flex space-x-2 text-xs text-nike-gray-900">
                <li>
                  <a href="#" className=" font-bold hover:text-nike-gray-500">
                    Find a Store
                  </a>
                </li>
                <span>|</span>
                <li>
                  <a href="#" className=" font-bold hover:text-nike-gray-500">
                    Help
                  </a>
                </li>
                <span>|</span>
                <li>
                  <a href="#" className=" font-bold hover:text-nike-gray-500">
                    Join Us
                  </a>
                </li>
                <span>|</span>
                <li>
                  <a href="#" className=" font-bold hover:text-nike-gray-500">
                    Sign Up
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </Container>
    </div>
  );
};

export default TopNavigation;
