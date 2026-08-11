import { Link } from "react-router-dom";
export default function Home() {
    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h1>Welcome to SocialApp</h1>
            <p>This is the Home Page</p>

            {/*Link to go into the dashboard */}
            <Link
                to="/dashboard"
                style={{
                    display: "inline-block",
                    padding: "10px 20px",
                    backgroundColor: "#007bff",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "5px",
                    marginTop: "1rem"
                }}
            > Go to Dashboard

            </Link>

        </div>
    )
}