import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function App() {
  const [data,setData]=useState([]);

  useEffect(()=>{
    fetch("http://127.0.0.1:8000/api/admission/6")
    .then(r=>r.json()).then(setData);
  },[]);

  return (
    <div className="container">
      <div className="title">📊 Admission Dashboard</div>
      <div className="card">
        <Bar data={{
          labels:data.map(d=>d.category),
          datasets:[{label:"Admissions",data:data.map(d=>d.value)}]
        }}/>
      </div>
    </div>
  );
}
export default App;
