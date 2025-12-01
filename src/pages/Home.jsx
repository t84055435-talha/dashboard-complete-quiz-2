// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import MatrixBackground from "../components/MatrixBackground";
import BiasDetector from "../components/BiasDetector";

function Home() {
  const [userToken, setUserToken] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    setUserToken(token);
  }, []);

  return (
    <div className="home-page">
      {userToken ? (
        <>
          <MatrixBackground />
          <BiasDetector />
        </>
      ) : (
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>
          Please <a href="/login">login</a> to access the home page.
        </h2>
      )}
    </div>
  );
}

export default Home;
