import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./layout/Header";
import { TablePage } from "./pages/TablePage";
import { UploadPage } from "./pages/UploadPage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<TablePage />} />
        <Route path="/upload" element={<UploadPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
