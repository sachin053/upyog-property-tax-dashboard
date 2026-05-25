const TopCityCard = ({ city, amount }) => {
  return (
    <div className="kpi-card top-city-card">
      <div className="kpi-title">
        Top Performing City
      </div>

      <div className="kpi-value">
        {city}
      </div>

      <p
        style={{
          marginTop: "10px",
          fontSize: "18px",
        }}
      >
        ₹ {amount.toLocaleString()}
      </p>
    </div>
  );
};

export default TopCityCard;