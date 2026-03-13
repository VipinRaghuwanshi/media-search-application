import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: 'search',
    initialState: {
        query: '',
        mediaType: 'photos',
        results: [],
        loading: false,
        error: null
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload;
        },
        setMediaType(state, action) {
            state.mediaType = action.payload;
        },
        setResults(state, action) {
            state.results = action.payload;
        },
        setLoading(state) {
            state.loading = false;
            state.error = null;
        },
        setError(state, action) {
            state.error = action.payload;
            state.loading = false;
        },
        clearResults(state) {
            state.results = [];
        }
    }
});

export const {
    setQuery,
    setMediaType,
    setResults,
    setLoading,
    setError,
    clearResults
} = searchSlice.actions;

export default searchSlice.reducer;