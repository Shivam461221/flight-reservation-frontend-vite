import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function AddRoute() {
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [departureTime, setDepartureTime] = useState('');

    const { token} = useSelector((store) => store.user);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        //const formattedDate = departureDate ? new Date(departureDate).toISOString().slice(0, 10) : '';
        //const formattedTime = `${departureDate}T${departureTime}:00`
        try {
            const response = await api.post("/routes", 
                {origin, destination, departureTime}, 
                {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }); 
            
            navigate('/view-flightlist');
        } catch (error) {
            console.error("Error adding flight:", error);
        }
    }
    return (
        <>
            <div className="add-flight">
                <h1 className="display-4 text-center">Add Route</h1>
                <form onSubmit={handleSubmit}>
                    <div className='form-group mt-3 mb-3'>
                        <input type="text" placeholder="Origin" className='form-control' onChange={(e) => setOrigin(e.target.value)} required />
                    </div>
                    <div className='form-group mt-3 mb-3'>
                        <input type="text" placeholder="Destination" className='form-control' onChange={(e) => setDestination(e.target.value)} required />
                    </div>
                    <div className='form-group mt-3 mb-3'>
                        <input type='time' placeholder="Departure Time" className='form-control' onChange={(e) => setDepartureTime(e.target.value)} required />
                    </div>
                    <div className='form-group mt-3 mb-3'>
                        <button type="submit" className=' btn btn-primary'>Add Route</button>
                    </div>
                </form>
            </div>
        </>
    )
}