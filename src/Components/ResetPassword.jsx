import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import api from "../api";

export default function ResetPassword() {
    const [newPassword, setNewPassword] = useState();
    const navigate = useNavigate();

    const searchParams = new URLSearchParams(useLocation().search);
    const token = searchParams.get('token');

     const handleReset = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/reset-password', null, {
                params: {
                    token,
                    newPassword
                }
            });
            toast.success('Password reset successfully!');
            setTimeout(() => navigate('/login'), 2000); // redirect to login
        } catch (error) {
            console.error(error);
            toast.error('Reset failed. Token may be invalid or expired.');
        }
    };

    return (
        <>
            <ToastContainer />
            <div className='login-form'>
                <h2 className='display-3'>Reset Password</h2>
                <form onSubmit={handleReset} className="search-form form-control">
                    <label htmlFor="">New Password</label>
                    <input type="password" placeholder="New Password" className='form-control mt-4 mb-3' value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                    <button type="submit" className='btn btn-primary mt-1 mb-3'>Reset Password</button>
                </form>
            </div>
        </>
    )
}