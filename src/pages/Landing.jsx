import { useState, useContext } from "react";
//import { loginRequest } from "../services/api.js";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Landing() {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        // login simulado sin backend
        login("demo@gym.com", password);

        navigate("/dashboard");
    };

    return (
        <>
            <header>
                <h2>GYM PRO</h2>
                <span>Iniciar sesión</span>
            </header>

            <section className="hero">
                <div>
                    <h1>Entrena tu mejor versión</h1>
                    <p>Clases, pesas, cardio y entrenadores expertos.</p>
                </div>

                <div className="login-box">
                    <h3>Iniciar Sesión</h3>

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <form onSubmit={handleLogin}>
                        <input
                            type="email"
                            placeholder="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button>Entrar</button>
                    </form>
                </div>
            </section>
        </>
    );
}
