import React from 'react'
import { Search } from "lucide-react";
import Icon from './Icon'

const SearchBar = () => {
  return (
    <div className="hidden lg:flex items-center bg-gray-100 rounded-full ">
      <Icon>
        <Search size={22} strokeWidth={1.8} />
      </Icon>
      <input
        type="text"
        placeholder="Search"
        className="border-none outline-none w-30 placeholder:text-gray-500 font-normal "
      />
    </div>
  );
};

export default SearchBar;