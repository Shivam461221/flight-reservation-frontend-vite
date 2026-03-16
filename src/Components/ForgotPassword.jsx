import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import api from "../api";

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/forgot-password', null, {
                params: { email }
            });
            toast.success(response.data || 'Reset link sent to your email!');
        } catch (error) {
            console.error(error);
            toast.error('Something went wrong. Please try again.');
        }
    };

    return (
        <>
            <ToastContainer />
            <div className='login-form'>
                <h2 className='display-3'>Forgot Password</h2>
                <form onSubmit={handleSubmit} className="search-form form-control">
                    <input type="email" placeholder="Your Email" className='form-control mt-4 mb-3' value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <button type="submit" className='btn btn-primary mt-1 mb-3'>Send Reset Links</button>
                    <button type="button" onClick={()=>navigate('/')}  className='btn btn-secondary mt-1 mb-3'>Home</button>
                </form>
            </div>
        </>
    )
}