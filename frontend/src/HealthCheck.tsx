import React, { useEffect, useState } from "react";

export function HealthCheck() {
  const [status, setStatus] = useState<string>("pending");

  useEffect(() => {
    fetch("http://localhost:3001/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div>
      <h2>Backend Health Check</h2>
      <p>Status: {status}</p>
    </div>
  );
}
