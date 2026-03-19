import { useEffect, useState } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function ModelInsights() {

  const [data,setData] = useState<any[]>([])
  const [metrics,setMetrics] = useState<any>(null)
  const [confusion,setConfusion] = useState<string>("")

  useEffect(()=>{

    fetch("http://localhost:5000/api/metrics")
      .then(res=>res.json())
      .then(m=>{

        setMetrics(m)

        setData([
          { name:"Random Forest", accuracy: (m.rf_accuracy*100).toFixed(2) },
          { name:"Logistic Regression", accuracy:(m.lr_accuracy*100).toFixed(2)}
        ])
      })

    fetch("http://localhost:5000/api/confusion")
      .then(res=>res.json())
      .then(d=>{
        if(d.image) setConfusion(d.image)
      })

  },[])

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        Model Performance Insights
      </h1>

      {metrics && (
        <div className="grid grid-cols-4 gap-6 mb-10">

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">RF Accuracy</p>
            <h2 className="text-3xl text-blue-600 font-bold">
              {(metrics.rf_accuracy*100).toFixed(2)}%
            </h2>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">RF F1 Score</p>
            <h2 className="text-3xl text-green-600 font-bold">
              {(metrics.rf_f1*100).toFixed(2)}%
            </h2>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">LR Accuracy</p>
            <h2 className="text-3xl text-purple-600 font-bold">
              {(metrics.lr_accuracy*100).toFixed(2)}%
            </h2>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <p className="text-gray-500">LR F1 Score</p>
            <h2 className="text-3xl text-orange-600 font-bold">
              {(metrics.lr_f1*100).toFixed(2)}%
            </h2>
          </div>

        </div>
      )}

      <div className="bg-white shadow rounded-xl p-8 mb-10">
        <h2 className="text-xl font-semibold mb-6">
          Model Accuracy Comparison
        </h2>

        {data.length>0 && (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="name"/>
              <YAxis/>
              <Tooltip/>
              <Bar dataKey="accuracy"/>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-white shadow rounded-xl p-8">
        <h2 className="text-xl font-semibold mb-6">
          Random Forest Confusion Matrix
        </h2>

        {confusion
          ? <img src={`data:image/png;base64,${confusion}`} className="mx-auto"/>
          : <p>No confusion matrix</p>
        }

      </div>

    </div>
  )
}