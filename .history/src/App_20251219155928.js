import "./App.css";
import Test from "./test/Test";
import { createTheme, ThemeProvider } from "@mui/material/styles";
const theme = createTheme({
  typography: {
    fontFamily: ["ChakraPetch", "sans-serif"].join(","),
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
