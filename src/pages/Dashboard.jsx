import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <div style={{ padding: "2rem" }}>
            <h1>Bienvenido, {user.nombre}!</h1>
            <p>Tu email: {user.email}</p>

            <button onClick={handleLogout} style={{ marginTop: "2rem" }}>
                Cerrar sesión
            </button>
        </div>
    );
}
