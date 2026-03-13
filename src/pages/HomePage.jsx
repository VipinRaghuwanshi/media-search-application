import { useSelector } from "react-redux"
import ResultGrid from "../components/resultGrid.jsx"
import SearchBar from "../components/SearchBar.jsx"
import Tabs from "../components/Tabs.jsx"

const HomePage = () => {

    const { query } = useSelector((store) => store.search)

    return (
        <div>

            <SearchBar />

            {query !== '' ? (
                <div>
                    <Tabs />
                    <ResultGrid />
                </div>
            ) : ''}

        </div>
    )
}

export default HomePage