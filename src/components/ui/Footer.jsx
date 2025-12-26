import React from "react";
import { footerData } from "./footerData";
import { ChevronDown } from "lucide-react";
import icon from '../../assets/icons/download.png'

const Footer = () => {
  return (
    <footer className="  pt-14 pb-12 text-gray-700 font-medium border-t border-black/10 ">
      <div className=" ml-8 px-6">
        <div className="grid max-w-4xl grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {footerData.map((col) => (
            <div key={col.id}>
              <h5 className="text-sm font-semibold mb-8 text-nike-black">
                {col.title}
              </h5>
              <ul className="space-y-3 text-sm font-semibold text-black/60">
                {col.items.map((item, i) => (
                  <li key={i}>
                    <a className="" href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className=" pt-16 flex flex-col md:flex-row items-center justify-between text-sm font-semibold text-black/60">
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <div className="mb-3 md:mb-0">
              © 2025 Nike, Inc. All Rights Reserved
            </div>
            <a className="hover:text-nike-black" href="#">
              Guides <span> <ChevronDown className="inline-block"/> </span>
            </a>
            <a className="hover:text-nike-black" href="#">
              Terms of Sale
            </a>
            <a className="hover:text-nike-black" href="#">
              Terms of Use
            </a>
            <a className="hover:text-nike-black" href="#">
              Nike Privacy Policy
            </a>
            <a className="hover:text-nike-black" href="#">
                <img src={icon} alt=""  className=" inline-block mr-0.5 mb-0.5"/>
              Your Privacy Choices
            </a>
            <a className="hover:text-nike-black" href="#">
              CA Supply Chains Act
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
