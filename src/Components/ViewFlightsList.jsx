import { useEffect, useState } from "react";
import api from "../api";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";


export default function ViewFlightsList() {
    const [flights, setFlights] = useState([]);
    const [filteredFlights, setFilteredFlights] = useState([]);
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [departureDate, setDepartureDate] = useState('');
    const { token } = useSelector((store) => store.user);

    const allFlights = async () => {
        try {
            const response = await api.get(`/flights/all`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },

            });
            setFlights(response.data);
            setFilteredFlights(response.data);

        } catch (error) {
            console.log('Error:', error.message);
        }
    };

    useEffect(() => {
        allFlights();

    }, []);

    const deleteFlight = async (id) => {
        try {
            const response = await api.delete(`/flights/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (response.data)
                toast.success('Flight Deleted');
            setFlights((prevFlights) => prevFlights.filter((flight) => flight.id !== id));
        }
        catch (error) {
            console.log(error.message);
            toast.error('Something went wrong');
        }
    };

    const filterFlights = () => {
        const filtered = flights.filter((flight) => {
            const matchesOrigin = origin ? flight.origin.toLowerCase().includes(origin.toLowerCase()) : true;
            const matchesDestination = destination ? flight.destination.toLowerCase().includes(destination.toLowerCase()) : true;
            const matchesDate = departureDate ? flight.departureDate === departureDate : true;
            return matchesOrigin && matchesDestination && matchesDate;
        });
        setFilteredFlights(filtered);
    };

    return <>
        <ToastContainer />
        <div className='booking-list p-4'>
            <h2 className='display-4 text-center'>All Flights</h2>

            <div className="mb-4 row g-3 align-items-center">
                <div className="col-md-3">
                    <input
                        type="text"
                        placeholder="Origin"
                        className="form-control"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <input
                        type="text"
                        placeholder="Destination"
                        className="form-control"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <input
                        type="date"
                        className="form-control"
                        value={departureDate}
                        onChange={(e) => setDepartureDate(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <button className="btn btn-primary" onClick={filterFlights}>
                        Filter Flights
                    </button>
                </div>
            </div>

            <table className='table table-striped table-bordered'>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Flight ID</th>
                        <th>Flight Number</th>
                        <th>Origin</th>
                        <th>Destination</th>
                        <th>Departure Date</th>
                        <th>Departure Time</th>
                        <th>Invoice</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        filteredFlights.map((flight, index) => <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{flight.id}</td>
                            <td>{flight.flightNumber}</td>
                            <td>{flight.origin}</td>
                            <td>{flight.destination}</td>
                            <td>{flight.departureDate}</td>
                            <td>{flight.departureTime}</td>
                            <td><button className='btn btn-info'  >Update</button>&nbsp;&nbsp;&nbsp;<button className='btn btn-danger' onClick={() => deleteFlight(flight.id)} >Delete</button></td>
                        </tr>)
                    }
                </tbody>
            </table>
        </div>
    </>
}