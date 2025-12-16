"use client"

import { useState, useEffect } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

function generateMockData() {
  const data = []
  for (let i = 0; i < 20; i++) {
    data.push({
      time: `${i}s`,
      cpu: Math.floor(Math.random() * 100),
      gpu: Math.floor(Math.random() * 100),
      ram: Math.floor(Math.random() * 100),
    })
  }
  return data
}

export function ResourceMonitor() {
  const [data, setData] = useState(generateMockData())

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const newData = [...prev.slice(1)]
        newData.push({
          time: `${newData.length}s`,
          cpu: Math.floor(Math.random() * 100),
          gpu: Math.floor(Math.random() * 100),
          ram: Math.floor(Math.random() * 100),
        })
        return newData
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const currentData = data[data.length - 1]

  const getStatusVariant = (value: number) => {
    if (value < 50) return "default"
    if (value < 75) return "secondary"
    return "destructive"
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
              <Badge variant={getStatusVariant(currentData.cpu)}>
                {currentData.cpu}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-500 transition-all duration-300"
                style={{ width: `${currentData.cpu}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">GPU Usage</CardTitle>
              <Badge variant={getStatusVariant(currentData.gpu)}>
                {currentData.gpu}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 transition-all duration-300"
                style={{ width: `${currentData.gpu}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">RAM Usage</CardTitle>
              <Badge variant={getStatusVariant(currentData.ram)}>
                {currentData.ram}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-300"
                style={{ width: `${currentData.ram}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resource Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cpu" stroke="#06b6d4" dot={false} name="CPU" />
              <Line type="monotone" dataKey="gpu" stroke="#a855f7" dot={false} name="GPU" />
              <Line type="monotone" dataKey="ram" stroke="#10b981" dot={false} name="RAM" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
