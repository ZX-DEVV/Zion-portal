import { BrowserRouter , Routes, Route, Link } from 'react-router-dom';
import "./App.css";
import Login from './Login.jsx';
import Dash from './Dash.jsx';
function App() {

  return (
    <>
      
      <BrowserRouter>
            <Routes >
          <Route path="/zeaz" element={<Login />} />
          <Route path="/" element={<Dash />} />

            </Routes>
          </BrowserRouter>
    </>
  );
}

export default App;
