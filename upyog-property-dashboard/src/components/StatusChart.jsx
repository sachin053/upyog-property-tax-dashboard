import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

const StatusChart = ({ data }) => {
  return (
    <div className="chart-container">
      <h2>Approved vs Rejected vs Pending</h2>
      <div style={{ overflowX: 'auto' }}>
        <BarChart width={Math.max(600, data.length * 100)} height={400} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="city" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Approved" fill="#10b981" />
          <Bar dataKey="Rejected" fill="#ef4444" />
          <Bar dataKey="Pending" fill="#f59e0b" />
        </BarChart>
      </div>
    </div>
  );
};

export default StatusChart;