import './App.css';

import Home from "./Components/ContextApi/Home";
import Login from "./Components/ContextApi/Login";
import { UserProvider } from './Components/ContextApi/UserContext';

function App() {
  return (

      <div>
        <UserProvider>
        <Home />
        <Login/>
        </UserProvider>
       </div>
  );
}


export default App;
