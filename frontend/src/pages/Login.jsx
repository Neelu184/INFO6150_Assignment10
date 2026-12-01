import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/authSlice";
import { useNavigate, Navigate } from "react-router-dom"; // added Navigate
import { getHomePath } from "../utils/roles";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector((state) => state.auth.loading);
  const currentUser = useSelector((state) => state.auth.user); // added

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const loggedInUser = await dispatch(loginUser({ email, password })).unwrap();
      navigate(getHomePath(loggedInUser.type), { replace: true });
    } catch (message) {
      setError(message);
    }
  };

  // Already logged in: send to the role's home page
  if (currentUser) {
    return <Navigate to={getHomePath(currentUser.type)} replace />;
  }

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p>Sign in to your CareerConnect account.</p>

        {error && <p className="error-message">{error}</p>}

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Signing In..." : "Login"}
        </button>
      </form>
    </main>
  );
}

export default Login;