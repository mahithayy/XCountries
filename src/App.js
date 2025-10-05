import "./styles.css";
import { useState, useEffect } from "react";

export default function App() {
  const [countries, setCountries] = useState([]);

  const fetchCountryData = async () => {
    try {
      const res = await fetch("https://xcountries-backend.labs.crio.do/all");
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setCountries(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchCountryData();
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
      {countries.map((country) => (
        <div
          key={country.cca3}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            border: "1px solid black",
            padding: "1rem",
            borderRadius: "8px"
          }}
        >
          <img
            src={country.flag}
            alt={`${country.name} flag`}
            width={100}
            height={100}
          />
          <p>{country.name}</p>
        </div>
      ))}
    </div>
  );
}
