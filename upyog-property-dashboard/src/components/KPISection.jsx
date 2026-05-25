import KPICard from "./KPICard";

const KPISection = ({ kpis }) => {
  return (
    <div className="kpi-grid">
      <KPICard
        title="Total Properties Registered"
        value={kpis.totalProperties}
      />

      <KPICard
        title="Total Properties Approved"
        value={kpis.approved}
      />

      <KPICard
        title="Total Properties Rejected"
        value={kpis.rejected}
      />

      <KPICard
        title="Total Collection (Rs.)"
        value={`₹ ${kpis.totalCollection.toLocaleString()}`}
      />
    </div>
  );
};

export default KPISection;