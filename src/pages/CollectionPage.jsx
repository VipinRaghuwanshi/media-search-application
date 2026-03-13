import { useSelector, useDispatch } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { clearCollection } from "../features/collectionSlice"
import { toast } from "react-toastify"

const CollectionPage = () => {

  const dispatch = useDispatch()

  const collection = useSelector(state => state.collection.items)

  const handleClearCollection = () => {
    dispatch(clearCollection())
    toast.success("Collection Cleared!")
  }

  return (
    <div className="overflow-auto px-10 py-6">

      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-medium">My Collection</h2>

        <button
          onClick={handleClearCollection}
          className="active:scale-95 transition cursor-pointer text-white bg-red-600 px-8 py-3 text-lg font-medium rounded"
        >
          Clear Collection
        </button>
      </div>

      <div className="flex justify-start w-full flex-wrap gap-6">

        {collection.length === 0 ? (
          <h2 className="text-xl font-medium text-gray-500">
            No items in collection
          </h2>
        ) : (
          collection.map((item, idx) => {
            return (
              <div key={idx}>
                <CollectionCard item={item} />
              </div>
            )
          })
        )}

      </div>

    </div>
  )
}

export default CollectionPage