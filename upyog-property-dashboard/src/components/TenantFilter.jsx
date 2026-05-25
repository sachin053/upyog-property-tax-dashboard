const TenantFilter = ({
  tenants,
  selectedTenant,
  setSelectedTenant,
}) => {
  return (
    <div className="filter-box">
      <select
        value={selectedTenant}
        onChange={(e) => setSelectedTenant(e.target.value)}
      >
        <option value="All Cities">All Cities</option>

        {tenants.map((tenant) => (
          <option key={tenant} value={tenant}>
            {tenant}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TenantFilter;