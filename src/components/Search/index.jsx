import React from 'react'

const Search = () => {
    return (
        <div className="searchBox w-[100%] h-[50px] bg-[#e5e5e5] rounded-[20px] relative p-2">
            <input type="text" placeholder="Search for products..." className="w-full h-[35px] 
            focus:outline-none p-2 text-[15px]"/> 
            {/* bg-inherit not required in the input tag above as it is already inherited from the parent div */}
        </div>
    )
}

export default Search;