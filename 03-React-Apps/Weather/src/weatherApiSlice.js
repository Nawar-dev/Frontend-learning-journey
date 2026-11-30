
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


let cancelAxios = null;

export const fetchWeather = createAsyncThunk(
  "weatherApi/fetchWeather",
  async (city) => {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=607b2a4b4aedc2e038ea25c3c829a439`,
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        },
    );
    const responseTemp = Math.round(response.data.main.temp - 272.15);
    const min = Math.round(response.data.main.temp_min - 272.15);
    const max = Math.round(response.data.main.temp_max - 272.15);
    const description = response.data.weather[0].description;
    const responseIcon = response.data.weather[0].icon;

    return {
      number: responseTemp,
      min,
      max,
      description,
      icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png `,
    };
  },
);

const weatherApiSlice = createSlice({
  name: "weatherApi",
  initialState: {
    weather: {},
    isLoading: false,
  },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchWeather.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.isLoading = false;
        state.weather = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.isLoading = false;
      });
  },
});

export default weatherApiSlice.reducer;
