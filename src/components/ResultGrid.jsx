import { fetchPhotos, fetchVideos } from "../api/mediaApi"
import { setError, setLoading, setResults } from "../features/searchSlice"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import ResultCard from "./ResultCard"

const ResultGrid = () => {

    const dispatch = useDispatch()

    const { query, mediaType, results, loading, error } = useSelector((store) => store.search)

    useEffect(() => {

        if (!query) return

        const getData = async () => {

            try {

                dispatch(setLoading())

                let data = []

                if (mediaType === "photos") {

                    const response = await fetchPhotos(query)

                    data = response.results.map((item) => ({
                        id: item.id,
                        type: "photo",
                        title: item.alt_description || "photo",
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        url: item.links.html
                    }))

                }

                if (mediaType === "videos") {

                    const response = await fetchVideos(query)

                    data = response.videos.map((item) => ({
                        id: item.id,
                        type: "video",
                        title: item.user.name || "video",
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                        url: item.url
                    }))

                }


                dispatch(setResults(data))

            } catch (err) {

                dispatch(setError(err.message))

            }

        }

        getData()

    }, [query, mediaType, dispatch])

    if (error) return <h1>Error: {error}</h1>

    if (loading) return <h1>Loading...</h1>

    return (
        <div className="flex justify-between w-full flex-wrap gap-6 overflow-auto px-10">

            {results && results.map((item) => (
                <ResultCard key={item.id} item={item} />
            ))}

        </div>
    )
}

export default ResultGrid