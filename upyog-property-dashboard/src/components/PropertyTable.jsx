const PropertyTable = ({ data }) => {
  return (
    <div className="table-container">
      <h2>Property Records</h2>

      <table>
        <thead>
          <tr>
            <th>Property ID</th>
            <th>City</th>
            <th>Owner</th>
            <th>Status</th>
            <th>Tax</th>
            <th>Collection</th>
          </tr>
        </thead>

        <tbody>
          {data.slice(0, 15).map((item) => (
            <tr key={item.property_id}>
              <td>{item.property_id}</td>

              <td>{item.tenant}</td>

              <td>{item.owner_name}</td>

              <td>{item.status}</td>

              <td>₹ {item.annual_tax_inr}</td>

              <td>₹ {item.collection_inr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PropertyTable;