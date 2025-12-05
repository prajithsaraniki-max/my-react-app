import './App.css';
import Ex10_Todolistfinal from './To';
import Home from "./Components/ContextApi/Home";
import Login from "./Components/ContextApi/Login";
import { UserProvider } from './Components/ContextApi/UserContext';
import Ex12_UseRef from './Components/Useref';
import Todolistfinal from './Components/Ex11todos';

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
