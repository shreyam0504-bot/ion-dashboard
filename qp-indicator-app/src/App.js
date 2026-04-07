import { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";

function App(){
  const [data,setData]=useState({value:0,max:100});

  useEffect(()=>{
    fetch("http://127.0.0.1:8000/api/exam/9")
    .then(r=>r.json()).then(setData);
  },[]);

  return (
    <div className="container">
      <div className="title">📊 Exam Dashboard</div>
      <div className="card">
        <Doughnut data={{
          datasets:[{
            data:[data.value,data.max-data.value],
            backgroundColor:["#4CAF50","#ddd"]
          }]
        }} options={{rotation:-90,circumference:180,cutout:"70%"}}/>
        <h2 style={{textAlign:"center"}}>{data.value}%</h2>
      </div>
    </div>
  );
}
export default App;
