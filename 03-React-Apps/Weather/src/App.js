import "./App.css";
import * as React from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";

// REACT
import { useEffect, useState } from "react";

// Material UI Compomnents
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Box from "@mui/material/Box";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

// XTERNAL LIBRARIES
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from "uuid";

// REDUX IMPORT
import { useSelector, useDispatch } from "react-redux";
import { fetchWeather } from "./weatherApiSlice";

moment.locale("ar");

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});


const cities = [
  { id: uuidv4(), lon: "46.6753", lat: "24.7136", name: "Riyadh" },
  { id: uuidv4(), lon: "55.2925", lat: "25.2653", name: "Dubai" },
  { id: uuidv4(), lon: "36.2765", lat: "33.5138", name: "Damascus" },
  { id: uuidv4(), lon: "18.6435", lat: "60.1282", name: "Sweden" },
  { id: uuidv4(), lon: "55.4455", lat: "25.4136", name: "Ajman" },
  { id: uuidv4(), lon: "11.6172", lat: "56.1554", name: "Denmark" },
  { id: uuidv4(), lon: "36.5682", lat: "32.7073", name: "As-Suwayda" },
];

export default function App() {
  // REDUX CODE
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => {
    return state.weather.isLoading;
  });

  const temp = useSelector((state) => {
    return state.weather.weather;
  })
  const { t, i18n } = useTranslation();

  // ==== STATES ====
  const [date, setDate] = useState({ date: "", time: "" });

  const [locale, setLocale] = useState("ar");

  const [city, setCity] = useState(cities[0]);

  const direction = locale === "ar" ? "rtl" : "ltr";

  // === EVENT HANDLERE ===
  function handleLanguageClick() {
    if (locale === "en") {
      setLocale("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
      setDate({
        date: moment().subtract(10, "days").calendar(),
        time: moment().format("LT"),
      });
    } else {
      setLocale("en");
      i18n.changeLanguage("en");
      moment.locale("en");
      setDate({
        date: moment().subtract(10, "days").calendar(),
        time: moment().format("LT"),
      });
    }
  }

  function handleCityChange(e) {
    setCity(e.target.value);
  }

  useEffect(() => {
    dispatch(fetchWeather(city));
    i18n.changeLanguage(locale);
  }, [city,dispatch,i18n,locale]);

  useEffect(() => {
    // trying redux
    setDate({
      date: moment().subtract(10, "days").calendar(),
      time: moment().format("LT"),
    });
    //   });

  }, []);
  
  return (
    <>
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" style={{ textAlign: "center" }}>
          {/* CONTENT CONTAINER */}
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {/* CITIES BOX */}
            <Box sx={{ width: "100%", textAlign: "left" }}>
              <FormControl variant="filled" sx={{ m: 1, width: "150px" }}>
                <InputLabel id="demo-simple-select-filled-label">
                  {t("City")}
                </InputLabel>
                <Select
                  labelId="demo-simple-select-filled-label"
                  id="demo-simple-select-filled"
                  value={city}
                  onChange={handleCityChange}
                  renderValue={(selected) => t(selected.name)}
                >
                  {cities.map((c) => {
                    return (
                      <MenuItem key={c.id} value={c}>
                        {t(c.name)}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
            </Box>
            {/* === CITIES BOX === */}

            {/* CARD */}
            <div
              dir={direction}
              style={{
                width: "100%",
                backgroundColor: "rgb(28 52 91 / 36%)",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0, 0.05)",
              }}
            >
              {/* CONTENT */}
              <div style={{}}>
                {/* CITY & TIME */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "space-between",
                  }}
                  dir={direction}
                >
                  <Typography
                    variant="h2"
                    gutterBottom
                    style={{ marginRight: "20px", fontWeight: "600" }}
                  >
                    {t(city.name)}
                  </Typography>
                  <Typography
                    variant="h5"
                    gutterBottom
                    style={{ marginLeft: "20px", fontWeight: "500" }}
                  >
                    {date.date}
                    <br />
                    {date.time}
                  </Typography>
                </div>
                {/* === CITY & TIME === */}

                <hr />

                {/* CONTAINER OF DEGREE & CLOUD ICON */}
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  {/* DEGREE & DESCRIPTION */}
                  <div>
                    {/* TEMP */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {isLoading ? (
                        <CircularProgress
                          style={{ color: "white" }}
                          aria-label="Loading…"
                        />
                      ) : (
                        ""
                      )}
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        {temp.number}
                      </Typography>
                      <img src={temp.icon} alt="Not Found" />
                    </div>
                    {/* === TEMP === */}

                    <Typography variant="h6" gutterBottom style={{}}>
                      {t(temp.description)}
                    </Typography>

                    {/* MIN & MAX */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "23px",
                      }}
                    >
                      <h5>
                        {t("min")} : {temp.min}
                      </h5>
                      <h5 style={{ margin: "0px 5px" }}>|</h5>
                      <h5>
                        {t("max")} : {temp.max}
                      </h5>
                    </div>
                    {/* === MIN & MAX === */}
                  </div>
                  {/* === DEGREE & DESCRIPTION === */}

                  <CloudIcon style={{ fontSize: "200px", color: "white" }} />
                </div>
                {/* === CONTAINER OF DEGREE & CLOUD ICON === */}
              </div>
              {/* === CONTENT === */}
            </div>
            {/* === CARD === */}

            {/* TRANSLATION CONTAINER */}
            <div
              dir={direction}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "end",
                marginTop: "20px",
              }}
            >
              <Button
                style={{ color: "white" }}
                variant="text"
                onClick={handleLanguageClick}
              >
                {locale === "en" ? "Arabic" : "إنجليزي"}
              </Button>
            </div>
            {/* === TRANSLATION CONTAINER === */}
          </div>
          {/* === CONTENT CONTAINER === */}
        </Container>
      </ThemeProvider>
    </>
  );
}
