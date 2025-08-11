import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import auth from "./firebase/firebase.config";


const Home = () => {

    const googleProvider = new GoogleAuthProvider();

    const handleGoogleClick = () => {
           
        signInWithPopup(auth, googleProvider)
        .then((res)=> res.json())
        .then((data) => console.log(data))

    }
    return (
        <div>
           <h2 className="text-blue-900"> this is home page</h2>
           <button onClick={handleGoogleClick} className="btn btn-accent">GOOGLE</button>
        </div>
    );
};

export default Home;