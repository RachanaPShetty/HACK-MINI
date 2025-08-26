import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8f9fa",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "1rem" }}>
        Skill Mapper for Rural Women
      </h1>
      <p style={{ fontSize: "1.25rem", marginBottom: "2rem" }}>
        Empowering women by mapping skills to opportunities
      </p>
      <Link to="/login" className="btn btn-primary btn-lg">
        Go to Login
      </Link>
    </div>
  );
}
