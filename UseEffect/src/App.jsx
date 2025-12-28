import { Routes,    Route } from "react-router-dom";
import Timer from "./components/Timer";
import TimerStop from "./components/TimerStop";
import NavBar from "./components/NavBar";

const App =()=>{
return(
  <>
 
  {/* <Timer/> */}
  {/* <TimerStop/> */}
<NavBar/>

<Routes>
<Route path="/Timer"element={<Timer/>}/>
<Route path="/TimerStop"element={<TimerStop/>}/>
</Routes>



  </>
)
}
export default App;