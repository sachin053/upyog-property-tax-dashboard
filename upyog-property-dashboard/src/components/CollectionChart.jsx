import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const CollectionChart = ({ data }) => {
  return (
    <div className="chart-container">
      <h2>Total Collection Per City</h2>
      <div style={{ overflowX: 'auto' }}>
        <BarChart width={Math.max(600, data.length * 100)} height={400} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="city" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="collection" fill="#2563eb" />
        </BarChart>
      </div>
    </div>
  );
};

export default CollectionChart;