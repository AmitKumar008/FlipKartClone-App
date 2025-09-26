import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk("products/fetch", async () =>{
    const response = await axios.get("https://fakestoreapi.com/products?limit=10");
 
    return response.data;
});

const productSlice = createSlice({
    name: "products",
    initialState:{ items:[] ,loading: false ,error:null} as{
        items:any[];
        loading:boolean;
        error:null | string;
    },
    reducers:{},
    extraReducers:(builder) =>{
        builder.addCase(fetchProducts.pending,(state) =>{
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchProducts.fulfilled,(state,action) =>{
            state.loading = false;
            state.items = action.payload;
        });
        builder.addCase(fetchProducts.rejected,(state,action) =>{
            state.loading = false;
            state.error = action.error.message || "Failed to fetch products";
    });
},
});

export default productSlice.reducer;