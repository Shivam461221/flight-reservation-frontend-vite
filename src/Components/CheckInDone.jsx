import { useNavigate } from "react-router-dom";
import { useDispatch} from "react-redux";
import { signOut } from "../Redux-config/UserSlice";

export default function CheckInDone(){
    const dispatch = useDispatch();
    return <>
        <div className="checkin-done ">
            <div className="">
            <h1 className="display-2">
                Checkin Successfull
            </h1>
            </div>
            <center>
            <button onClick={() => dispatch(signOut())} className="btn btn-outline-primary">Home</button>
            </center>
        </div>
    </>
}