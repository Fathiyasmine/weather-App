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
const theme = createTheme({
  typography: {
    fontFamily: ["Roboto", "Arial", "sans-serif"],
  },
});
let cancelAxios = null;
function App() {
  console.log("rendering the compenting (mounting)");
  const [temp, setTemp] = useState(null);
  useEffect(() => {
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
        console.log(responseTemp);
        setTemp(responseTemp);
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
                  dir="ltr"
                >
                  <Typography
                    variant="h2"
                    style={{ marginRight: "20px", fontWeight: "600" }}
                  >
                    Alger
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    Vendredi-2025 5:00 PM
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
                    <div>
                      <Typography variant="h2" style={{ textAlign: "right" }}>
                        {temp}
                      </Typography>
                      {/*todo:temp image */}
                    </div>
                    {/*--temp-- */}
                    <Typography variant="h6">broken clouds</Typography>
                    {/*min and max */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <h5>Min : 34</h5>
                      <h5 style={{ margin: "0px 5px" }}>|</h5>
                      <h5>Max : 39</h5>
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
              dir="ltr"
              style={{
                display: "flex",
                justifyContent: "end",
                width: "100%",
                marginTop: "20px",
              }}
            >
              <Button style={{ color: "white" }} variant="text">
                Arabe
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
