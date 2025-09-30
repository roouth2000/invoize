import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";

const Login = () => {
    const navigateTo = useNavigate();
    const { setUserData } = useContext(AuthContext);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const handleLogin = async (data) => {
        try {
            const res = await axios.post("http://localhost:3000/api/user/login", data, {
                withCredentials: true,
                headers: {
                    "Content-Type": "application/json",
                },
            });

            toast.success(res.data.message);

            const { token, user } = res.data;

            setUserData({
                token,
                user,
            });

            navigateTo("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit(handleLogin)}>
            <h2>Login</h2>
            <input
                type="email"
                placeholder="Email"
                {...register("email", { required: true })}
            />
            {errors.email && <p>Email is required</p>}

            <input
                type="password"
                placeholder="Password"
                {...register("password", { required: true })}
            />
            {errors.password && <p>Password is required</p>}

            <p className="forgot-password">
                <Link to={"/password/forgot"}>Forgot your password?</Link>
            </p>

            <button type="submit">Login</button>
        </form>
    );
};

export default Login;
