import ProgressTracker from "./progressTracker.jsx";
import {Link} from "react-router-dom";
const getInfo = localStorage.getItem('userData');
const makeParse = JSON.parse(getInfo);
const num = Number(makeParse.userData.incomeAmount);
function Home() {
    return (
        <div>
            <h1>Welcome To Finical Tracker!</h1>
            <Link to="/form">
                Form
            </Link>
            <span>  </span>
            <Link to="/bills">
                Bills
            </Link>
            <span>  </span>
            <Link to="/goals">
                Goals
            </Link>
            <ProgressTracker currentAmount={915} goalAmount={num}/>
        </div>
    );
}

export default Home;