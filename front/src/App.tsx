import { useEffect, useState } from "react";
import "./App.css";

type HelloResponse = {
  message: string;
};

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api")
      .then((res) => res.json())
      .then((data: HelloResponse) => setMessage(data.message));
  }, []);

  return <div className="App">Message from the backend: {message}</div>;
}

export default App;
