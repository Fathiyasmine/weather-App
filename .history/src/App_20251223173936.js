import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
//react
import { useEffect, useState } from "react";
//import MUI components here
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
//external librairies
import axios from "axios";
import { useTranslation } from "react-i18next";

import moment from "moment";
import "moment/min/locales";
moment.locale("ar");

const theme = createTheme({
  typography: {
    fontFamily: ["Roboto", "Arial", "sans-serif"],
  },
});
let cancelAxios = null;
function App() {
  const { t, i18n } = useTranslation();
  //t:fct de traduction
  //i18n:variable de changement de la langue
  //====states===//
  const [dateAndTime, setDateAndTime] = useState("");
  console.log("rendering the compenting (mounting)");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });
  const [locale, setLocale] = useState("ar");
                dir={locale === "ar" ? "rtl" : "ltr"}

  //event handlers
  function handleLanguageClick() {
    if (locale === "en") {
      setLocale("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
      setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    } else {
      setLocale("en");
      i18n.changeLanguage("en");
      moment.locale("en");
      setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    }
  }
  useEffect(() => {
    i18n.changeLanguage(locale);
  }, []);
  useEffect(() => {
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    // Requêter un utilisateur avec un ID donné.
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=36.76&lon=3.05&appid=3ee7fafb3ca36a6bb34d8a179baa90dd",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (response) {
        // en cas de réussite de la requête
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;
        console.log(min, max, description);
        setTemp({
          number: responseTemp,
          min: min,
          max: max,
          description: description,
          icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
        });
        console.log(response.data);
      }) //-272.15 pour convertir la temp en celecius
      .catch(function (error) {
        // en cas d’échec de la requête
        console.log(error);
      });
    return () => {
      console.log("cancling");
      cancelAxios();
    };
  }, []); //[] dependance pour app la fct de useeffect une seule fois quand la page se charge
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          {/*content container */}
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {/*Card */}
            <div
              dir="ltr"
              style={{
                width: "100%",
                background: "#2196f3",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0,0.05)",
              }}
            >
              {/*content */}
              <div>
                {/*city and time */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "start",
                    alignItems: "end",
                  }}
                  dir={locale === "ar" ? "rtl" : "ltr"}
                >
                  <Typography
                    variant="h2"
                    style={{ marginRight: "20px", fontWeight: "600" }}
                  >
                    {t("Alger")}
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    {dateAndTime}
                  </Typography>
                </div>
                {/*--city and time-- */}
                <hr />
                {/*container of degree + CloudIcon */}
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  {/*degre and description */}
                  <div>
                    {/*temp */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h2" style={{ textAlign: "right" }}>
                        {temp.number}
                      </Typography>
                      <img
                        src={"https://openweathermap.org/img/wn/03n@2x.png"}
                        alt=""
                      />
                    </div>
                    {/*--temp-- */}
                    <Typography variant="h6">{t(temp.description)}</Typography>
                    {/*min and max */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <h5>
                        {t("min")}:{temp.min}
                      </h5>
                      <h5 style={{ margin: "0px 5px" }}>|</h5>
                      <h5>
                        {t("max")}:{temp.max}
                      </h5>
                    </div>
                  </div>
                  {/*--degre and description-- */}
                  <CloudIcon style={{ color: "white", fontSize: 200 }} />
                </div>
                {/*--container of degree + CloudIcon --*/}
              </div>
              {/*--content-- */}
            </div>
            {/*--Card-- */}
            {/*translation container */}
            <div
              dir={locale === "ar" ? "rtl" : "ltr"}
              style={{
                display: "flex",
                justifyContent: "end",
                width: "100%",
                marginTop: "20px",
              }}
            >
              <Button
                style={{ color: "white" }}
                variant="text"
                onClick={handleLanguageClick}
              >
                {locale === "en" ? "Arabic" : "English"}
              </Button>
            </div>
            {/*--translation container --*/}
          </div>
          {/*--content container -*/}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;

/*
*Explication du comportement de useEffect
Ce que tu observes est le comportement du Strict Mode de React en développement. Voici ce qui se passe :
*Le cycle complet :

Premier render → "rendering the component (mounting)"
Exécution de useEffect → Lance la requête axios
Cleanup immédiat → "cancling" + annulation de la requête
Deuxième render → "rendering the component (mounting)"
Nouvelle exécution de useEffect → Lance une nouvelle requête
Cleanup final → "cancling" quand le composant se démonte vraiment

*Pourquoi ce comportement ?
En mode développement, React monte intentionnellement le composant deux fois pour détecter les bugs potentiels, notamment :

Les effets qui ne nettoient pas correctement leurs ressources
Les problèmes de memory leaks
Les requêtes non annulées

*En production
Ce double rendu n'existe pas en production. Le composant sera monté une seule fois et useEffect s'exécutera une seule fois.
Ton code
Ton implémentation avec cancelToken est parfaite car elle gère correctement le cleanup. La fonction de cleanup annule la requête si le composant se démonte avant que la réponse arrive, ce qui évite :

Les memory leaks
Les mises à jour de state sur un composant démonté
Les requêtes inutiles

*Note : Axios CancelToken est déprécié. Utilise plutôt AbortController :
useEffect(() => {
  const controller = new AbortController();
  
  axios.get(url, { signal: controller.signal })
    .then(response => setTemp(Math.round(response.data.main.temp - 272.15)))
    .catch(error => console.log(error));
  
  return () => controller.abort();
}, []); */
