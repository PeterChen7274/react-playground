import { useNavigate, useParams } from "react-router-dom";
export function Win() {
    const { points } = useParams();
    const nav = useNavigate();
    const home = () => {
        nav('/');
    }
    return (<>
        <p> You scored {points} point!</p>
        <button onClick={home}> return to home</button>
    </>)
}