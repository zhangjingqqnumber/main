import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// 杭州最近14天天气数据 (来源: Open-Meteo API)
const data = [
  { date: '08-12', maxTemp: 34.0, minTemp: 25.9, precipitation: 3.00 },
  { date: '08-13', maxTemp: 33.4, minTemp: 26.4, precipitation: 9.80 },
  { date: '08-14', maxTemp: 32.5, minTemp: 25.5, precipitation: 17.30 },
  { date: '08-15', maxTemp: 31.1, minTemp: 26.0, precipitation: 21.30 },
  { date: '08-16', maxTemp: 31.6, minTemp: 25.8, precipitation: 0.00 },
  { date: '08-17', maxTemp: 33.7, minTemp: 23.7, precipitation: 0.30 },
  { date: '08-18', maxTemp: 29.9, minTemp: 25.0, precipitation: 6.30 },
  { date: '08-19', maxTemp: 32.8, minTemp: 26.0, precipitation: 0.00 },
  { date: '08-20', maxTemp: 33.5, minTemp: 24.4, precipitation: 0.00 },
  { date: '08-21', maxTemp: 33.2, minTemp: 25.8, precipitation: 0.00 },
  { date: '08-22', maxTemp: 29.9, minTemp: 26.1, precipitation: 2.70 },
  { date: '08-23', maxTemp: 33.1, minTemp: 25.9, precipitation: 12.30 },
  { date: '08-24', maxTemp: 32.4, minTemp: 26.4, precipitation: 1.20 },
  { date: '08-25', maxTemp: 30.1, minTemp: 27.2, precipitation: 9.60 },
];

export default function LineChartComponent() {
  return (
    <div className="w-full h-[450px] p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg border border-blue-100">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800">🌤️ 杭州未来14天天气预报</h2>
        <p className="text-sm text-gray-500 mt-1">数据来源：Open-Meteo · 温度单位：°C · 降水单位：mm</p>
      </div>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 10,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
          <XAxis 
            dataKey="date" 
            stroke="#64748b"
            tick={{ fill: '#64748b', fontSize: 12 }}
            label={{ value: '日期', position: 'insideBottomRight', offset: -5, fill: '#64748b', fontSize: 12 }}
          />
          <YAxis 
            yAxisId="left"
            stroke="#ef4444"
            tick={{ fill: '#ef4444', fontSize: 11 }}
            label={{ value: '温度 (°C)', angle: -90, position: 'insideLeft', fill: '#ef4444', fontSize: 12 }}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            stroke="#3b82f6"
            tick={{ fill: '#3b82f6', fontSize: 11 }}
            label={{ value: '降水 (mm)', angle: 90, position: 'insideRight', fill: '#3b82f6', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)', 
              borderRadius: '8px', 
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
            labelStyle={{ color: '#1e293b', fontWeight: 'bold' }}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="maxTemp"
            name="最高温"
            stroke="#ef4444"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#ef4444' }}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="minTemp"
            name="最低温"
            stroke="#f97316"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#f97316' }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="precipitation"
            name="降水量"
            stroke="#3b82f6"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#3b82f6' }}
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
