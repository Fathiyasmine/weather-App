import "./App.css";
import Test from "./test/Test";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: ["Roboto", "Arial", "sans-serif"],
  },
});

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Test />
      </ThemeProvider>
    </div>
  );
}

export default App;
