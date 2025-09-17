import { Routes, Route } from "react-router-dom";
import Rootlayout from "./Layout/Rootlayout";
import Home from "./Page/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Rootlayout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;