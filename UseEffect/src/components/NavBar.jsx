import { Link } from "react-router-dom";

const NavBar =()=>{
    return(
        <>
        
        <div className="bg-gray-500 flex justify-around p-5 ">
            <div className=" flex gap-5">
                <Link className="bg-amber-300 p-1 rounded" to='/Timer'>Timer</Link>
                <Link className="bg-amber-300 p-1 rounded" to='/TimerStop'>TimerStop</Link>
            </div>
        </div>
        
        
        </>
    )
}
export default NavBar;