import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("/api/jsondata")
      .then((response) => {
        setData(response.data.members);
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
      });
  }, []);

  return (
    <>
      <h1>Chai or Code</h1>

      <p>Data: {data.length}</p>

      {data.map((da, index) => (
        <div key={index}>
          <h3>{da.name}</h3>
          <h4>{da.age}</h4>
          <p>Secret Identity: {da.secretIdentity}</p>

          <h4>Powers:</h4>
          {da.powers.map((power, i) => (
            <p key={i}>{power}</p>
          ))}
        </div>
      ))}
    </>
  );
}

export default App;
