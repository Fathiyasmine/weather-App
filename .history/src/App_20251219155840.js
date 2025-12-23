import "./App.css";
import Test from "./test/Test";
import { createTheme, ThemeProvider } from "@mui/material/styles";
const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

function App() {
  return (
    <div className="App">
      <Test />
    </div>
  );
}

export default App;
