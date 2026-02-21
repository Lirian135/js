import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const savedUsers = localStorage.getItem("persistedUsers");

const initialState = {
  
  list: savedUsers ? JSON.parse(savedUsers) : [],
  loading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    if (!res.ok) throw new Error("Failed to fetch users")
    return await res.json()
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.list = [action.payload, ...state.list];
      
      localStorage.setItem("persistedUsers", JSON.stringify(state.list));
    },
    updateUser: (state, action) => {
      const index = state.list.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
       
        localStorage.setItem("persistedUsers", JSON.stringify(state.list));
      }
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter((u) => u.id !== action.payload);
      
      localStorage.setItem("persistedUsers", JSON.stringify(state.list));
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      
      if (state.list.length === 0) {
        state.list = action.payload;
        localStorage.setItem("persistedUsers", JSON.stringify(action.payload));
      }
      state.loading = false;
    });
    
  },
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions
export default usersSlice.reducer