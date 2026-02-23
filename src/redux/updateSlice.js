import { createSlice } from "@reduxjs/toolkit";

export const updateSlice = createSlice({
    name: 'update',
    initialState: {
        name: 'Oladoye',
    },
    reducers: {
        update: (state, action) =>{
            state.name = action.payload
        }
    }
})

export const {update} = updateSlice.actions

export default updateSlice.reducer