import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../features/searchSlice";
import { FiSearch } from "react-icons/fi";

const SearchBar = () => {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(setQuery(text));
        setText("");
    };

    return (
        <div className="bg-slate-900 w-full py-10 px-10 border-b border-white/10">
            <form
                onSubmit={submitHandler}
                className="flex gap-4 items-center w-full max-w-6xl mx-auto"
            >

                {/* Input with icon */}
                <div className="relative w-full">

                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                        type="text"
                        placeholder="Search anything..."
                        className="
                        w-full
                        pl-12
                        pr-6
                        py-4
                        text-lg
                        text-white
                        bg-white/5
                        border border-white/30
                        rounded-xl
                        outline-none
                        placeholder-gray-500
                        focus:border-blue-500
                        transition
                        "
                    />

                </div>

                <button
                    type="submit"
                    className="
                    px-8 py-4
                    text-lg
                    font-medium
                    rounded-xl
                    bg-blue-600
                    text-white
                    hover:bg-blue-700
                    transition
                    active:scale-95
                    "
                >
                    Search
                </button>

            </form>
        </div>
    );
};

export default SearchBar;