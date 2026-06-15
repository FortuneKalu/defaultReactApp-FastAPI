import { useEffect, useState } from "react";
import client from "../api/client";

export default function Home() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    client
      .get("/health")
      .then((res) => setHealth(res.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="home">
      <h1>Welcome</h1>
      {error && <p className="error">Error: {error}</p>}
      {health && (
        <div className="health-card">
          <p>Status: <strong>{health.status}</strong></p>
          <p>Message: <strong>{health.message}</strong></p>
        </div>
      )}
      {!health && !error && <p>Checking server health...</p>}
    </main>
  );
}
