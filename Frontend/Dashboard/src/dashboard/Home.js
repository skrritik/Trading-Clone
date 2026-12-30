import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const API_URL = process.env.REACT_APP_API_URL || "https://trading-clone-9aet.onrender.com";
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL || "https://trading-clone-frontend.vercel.app";

function Home() {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const verifySession = async () => {
      try {
        const response = await fetch(`${API_URL}/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        const data = await response.json();

        if (!response.ok || !data.status) {
          window.location.assign(`${FRONTEND_URL}/login`);
          return;
        }

        setUsername(data.user);
      } catch (error) {
        window.location.assign(`${FRONTEND_URL}/login`);
      } finally {
        setLoading(false);
      }
    };

    verifySession();
  }, []);

  if (loading) {
    return <p style={{ padding: "24px" }}>Checking session...</p>;
  }

  if (!username) {
    return null;
  }

  return (
    <>
      <TopBar username={username} />
      <Dashboard username={username} />
    </>
  );
}

export default Home;