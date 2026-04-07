import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";

function App(){
  const [data,setData]=useState([]);

  useEffect(()=>{
    fetch("http://127.0.0.1:8000/api/admission/8")
    .then(r=>r.json())
    .then(setData);
  },[]);

  const chartData = {
    labels: data.map(d => d.category),
    datasets: [{
      data: data.map(d => d.value),

      // 🔥 Blue + Green combo
      backgroundColor: [
        "#3b82f6",  // Blue (Filled)
        "#22c55e"   // Green (Available)
      ],

      borderColor: "#ffffff",
      borderWidth: 2
    }]
  };

  return (
    <div className="container">
      <div className="title">📊 Admission Dashboard</div>

      <div className="card">
        <Pie data={chartData} />
      </div>
    </div>
  );
}

export default App;