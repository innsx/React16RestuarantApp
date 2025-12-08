import "./App.css";
import { Container, Typography } from "@material-ui/core";
import Order from "./components/Order/index.js";

function App() {
  return (
    <Container maxWidth="md">
      <Typography variant="h2" align="center" gutterBottom>
        Resturant App
      </Typography>
      <Order />
    </Container>
  );
}

export default App;
