"use client";
import { useState } from "react";

export default function login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handlesubmit(e) {
    console.log("Submit")
    e.preventDefault();

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message);
        return;
      }
      if (data.user.role === "admin") {
        window.location.assign("/dashboard");
      } else {
        window.location.assign("/student");
      }
    } catch {
      setMessage("Unable to login");
    }

    return 0;
  }
  return (
    <>
      Login Page
      <form onSubmit={handlesubmit}>
        Email:
        <input
          className="border px-4 py-2"
          type="email"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          value={email}
        />
        Password:
        <input
          className="border px-4 py-2"
          type="password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          value={password}
        />
        <input
          type="submit"
          value="Login"
          className="border px-4 py-2 bg-green-400"
        />
      </form>
      {message}
    </>
  );
}
