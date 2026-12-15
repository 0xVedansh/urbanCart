import React from 'react';
import { Search as SearchIcon } from 'lucide-react';
import './style.css';

const Search = () => {
    return (
        <div className="searchBox w-[100%] h-[50px] bg-[#e5e5e5] rounded-[20px] relative p-2">
            <input type="text" placeholder="Search for products..." className="w-full h-[35px] 
            focus:outline-none p-2 text-[15px]"/> 
            {/* bg-inherit not required in the input tag above as it is already inherited from the parent div */}

            <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-[42px] px-6 flex items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-sm shadow-md hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 active:scale-95 transition-all duration-200"
            >
                <SearchIcon size={18} strokeWidth={2.5} />
                Search
            </button>
        </div>
    )
}

export default Search;