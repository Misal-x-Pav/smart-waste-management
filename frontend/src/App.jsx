import { useState } from "react";
import Upload from "./components/Upload";
import Result from "./components/Result";

function App() {
  const [result, setResult] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Smart Waste Segregation Dashboard</h1>

      <Upload setResult={setResult} />

      <Result result={result} />
    </div>
  );
}

export default App;