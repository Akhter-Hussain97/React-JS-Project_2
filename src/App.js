
import { useState } from 'react';
import './App.css';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import About from './components/About';
import TextForm from './components/textform';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
function App() {
  const [mode, setMode]=useState('light');
  const[alert, setAlert]=useState(null);
  const ShowAlert=(message,type)=>{
  setAlert({
      msg:message,
      type:type
  });
  setTimeout(() => {
    setAlert(null);
    
  }, 1500);
}
  const ToggleMode=()=>{
       if(mode==='light'){
        setMode('dark');
        document.body.style.backgroundColor='gray';
        ShowAlert("Dark Mode has been enabled", "success");
        setInterval(()=>{
        document.title='textUtiles-Dark Mode is Amazing';
        },2000)
       }
       else{
        setMode('light');
        document.body.style.backgroundColor='white';
        ShowAlert("Light Mode has been enabled", "success");
        setInterval(()=>{
          document.title='textUtiles-Light Mode enabled now';
        },1500)
       }
      }
  return (
  <>
     <Router>
   <Navbar mode={mode} Text="Long live GB" ToggleMode={ToggleMode} />
   <Alert alert={alert}/>
   <div className="container my-3">
       <Routes>
          <Route exact path="/about" element={<About/>} />
          <Route exact path="/" element={<TextForm ShowAlert={ShowAlert} alert={alert} heading="Here the Text Analyze to it. " mode={mode}/>} />
          </Routes>
          </div>
      </Router>
  </>
  );
}

export default App;
