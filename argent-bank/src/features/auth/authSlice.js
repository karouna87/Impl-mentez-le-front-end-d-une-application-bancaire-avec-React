import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// LOGIN
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3001/api/v1/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.status !== 200) {
        return thunkAPI.rejectWithValue(data.message);
      }

      return data.body.token;
    } catch (error) {
      return thunkAPI.rejectWithValue("Network error");
    }
  }
);

// FETCH PROFILE
export const fetchUserProfile = createAsyncThunk(
  "auth/fetchUserProfile",
  async (token, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3001/api/v1/user/profile", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.status !== 200) {
        return thunkAPI.rejectWithValue(data.message);
      }

      return data.body;
    } catch (error) {
      return thunkAPI.rejectWithValue("Network error");
    }
  }
);

// UPDATE PROFILE
export const updateUserProfile = createAsyncThunk(
  "auth/updateUserProfile",
  async ({ firstName, lastName }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;

      const response = await fetch("http://localhost:3001/api/v1/user/profile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ firstName, lastName }),
      });

      const data = await response.json();

      if (data.status !== 200) {
        return thunkAPI.rejectWithValue(data.message);
      }

      return data.body;
    } catch (error) {
      return thunkAPI.rejectWithValue("Network error");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    user: null,
    status: "idle",
    error: null,
  },
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
    },
  },

  // 👉 EXTRA REDUCERS EXACTEMENT ICI
  extraReducers: (builder) => {
    builder

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // FETCH PROFILE
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      })

      // UPDATE PROFILE
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.user = {
            ...state.user,
            firstName: action.payload.firstName,
            lastName: action.payload.lastName,
        };
        });

    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
