import './App.css';
import  {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact'; 
import Nav from './components/Nav';
import Users from './Pages/Users';

function App() {
   
  return   (
    <div>
      <Router>
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users/:id" element={<Users />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
