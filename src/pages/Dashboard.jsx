import { Outlet, Link } from "react-router-dom";

export default function Dashboard() {
    return (
        <div style={{ display: "flex" }}>
            <nav style={{ padding: "1rem", width: "200px", backgroundColor: "#f0f0f0" }}>
                <ul>
                    <li><Link to="profile">Profile Settings</Link></li>
                    <li><Link to="account">Account Settings</Link></li>
                    <li><Link to="security">Security Settings</Link></li>
                </ul>
            </nav>
            <main style={{ flex: 1, padding: "1rem" }}>
                <h2>Dashboard</h2>
                <Outlet /> {/* Child components render here */}
            </main>
        </div>
    );
}