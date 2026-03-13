import { useDispatch, useSelector } from "react-redux";
import { setMediaType } from "../features/searchSlice";

const Tabs = () => {

    const tabs = ["photos", "videos"];

    const dispatch = useDispatch();

    const activeTab = useSelector((state) => state.search.mediaType);

    return (
        <div className="flex gap-5 p-10">

            {tabs.map((elem) => (
                <button
                    key={elem}
                    className={`${activeTab === elem ? "bg-blue-700" : "bg-gray-500"} transition cursor-pointer active:scale-95 px-5 py-2 rounded uppercase`}
                    onClick={() => dispatch(setMediaType(elem))}
                >
                    {elem}
                </button>
            ))}

        </div>
    );
};

export default Tabs;