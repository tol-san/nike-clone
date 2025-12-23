import React from "react";

const MegaMenu = ({mouseHover}) => {
  return (
    <div className=" bg-green-800 w-full">
      <nav>
        <ul className=" flex space-x-12  justify-center">
          <li>
            News & Feature
            <ul>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
            </ul>
          </li>
          <li>
            Shoes
            <ul>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
            </ul>
          </li>
          <li>
            Clothing
            <ul>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
              <li>lorem</li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default MegaMenu;
