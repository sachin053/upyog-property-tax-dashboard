import { useState, useEffect } from 'react';
import ChatAssistant from './components/ChatAssistant';
import Sidebar from './components/Sidebar';
import KPISection from './components/KPISection';
import TopCityCard from './components/TopCityCard';
import TenantFilter from './components/TenantFilter';
import CollectionChart from './components/CollectionChart';
import StatusChart from './components/StatusChart';
import PropertyTable from './components/PropertyTable';
import './App.css';

function App() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTenant, setSelectedTenant] = useState('All Cities');

  // Generate summary from data
  const generateSummary = (properties) => {
    const totalProperties = properties.length;
    const approved = properties.filter((p) => p.status === 'Approved').length;
    const rejected = properties.filter((p) => p.status === 'Rejected').length;
    const pending = properties.filter((p) => p.status === 'Pending').length;
    const totalCollection = properties.reduce((sum, p) => sum + p.collection_inr, 0);
    const avgTax = properties.reduce((sum, p) => sum + p.annual_tax_inr, 0) / totalProperties;

    // City-level breakdown
    const cityStats = {};
    properties.forEach((p) => {
      if (!cityStats[p.tenant]) {
        cityStats[p.tenant] = {
          total: 0,
          approved: 0,
          rejected: 0,
          pending: 0,
          collection: 0,
        };
      }
      cityStats[p.tenant].total++;
      cityStats[p.tenant].collection += p.collection_inr;
      if (p.status === 'Approved') cityStats[p.tenant].approved++;
      if (p.status === 'Rejected') cityStats[p.tenant].rejected++;
      if (p.status === 'Pending') cityStats[p.tenant].pending++;
    });

    let citySummary = '\n\nCity-wise Breakdown:\n';
    Object.entries(cityStats)
      .sort((a, b) => b[1].collection - a[1].collection)
      .forEach(([city, stats]) => {
        citySummary += `- ${city}: ${stats.total} properties, ${stats.approved} approved, ${stats.rejected} rejected, ${stats.pending} pending, ₹${stats.collection.toLocaleString('en-IN')} collection\n`;
      });

    return `
Property Tax Analytics Summary:
- Total Properties: ${totalProperties}
- Approved: ${approved}
- Rejected: ${rejected}
- Pending: ${pending}
- Total Collection: ₹${totalCollection.toLocaleString('en-IN')}
- Average Tax per Property: ₹${avgTax.toFixed(2)}${citySummary}
    `.trim();
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/properties.json');
        if (!res.ok) throw new Error('Failed to load property data');
        const properties = await res.json();
        setData(properties);

        // Generate summary for AI
        const summaryText = generateSummary(properties);
        setSummary(summaryText);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Filter data by tenant
  const filteredData = selectedTenant === 'All Cities'
    ? data
    : data.filter((item) => item.tenant === selectedTenant);

  // Compute KPIs
  const kpis = {
    totalProperties: data.length,
    approved: data.filter((p) => p.status === 'Approved').length,
    rejected: data.filter((p) => p.status === 'Rejected').length,
    totalCollection: data.reduce((sum, p) => sum + p.collection_inr, 0),
  };

  // Get top city
  const getTopCity = () => {
    const collections = {};
    data.forEach((item) => {
      if (!collections[item.tenant]) {
        collections[item.tenant] = 0;
      }
      collections[item.tenant] += item.collection_inr;
    });
    let topCity = '';
    let max = 0;
    Object.keys(collections).forEach((city) => {
      if (collections[city] > max) {
        max = collections[city];
        topCity = city;
      }
    });
    return { city: topCity, amount: max };
  };

  const topCity = getTopCity();

  // Prepare collection chart data
  const collectionChartData = Array.from(
    { length: Object.keys([...new Set(data.map((p) => p.tenant))]).length },
    (_, i) => {
      const cities = [...new Set(data.map((p) => p.tenant))];
      const city = cities[i];
      const collection = data
        .filter((p) => p.tenant === city)
        .reduce((sum, p) => sum + p.collection_inr, 0);
      return { city, collection };
    }
  );

  // Prepare status chart data
  const statusChartData = Array.from(
    { length: Object.keys([...new Set(data.map((p) => p.tenant))]).length },
    (_, i) => {
      const cities = [...new Set(data.map((p) => p.tenant))];
      const city = cities[i];
      const approved = data.filter((p) => p.tenant === city && p.status === 'Approved').length;
      const rejected = data.filter((p) => p.tenant === city && p.status === 'Rejected').length;
      const pending = data.filter((p) => p.tenant === city && p.status === 'Pending').length;
      return { city, Approved: approved, Rejected: rejected, Pending: pending };
    }
  );

  // Get unique tenants
  const tenants = [...new Set(data.map((p) => p.tenant))];

  if (loading) return <div style={{ padding: 24 }}>Loading property data...</div>;
  if (error) return <div style={{ padding: 24, color: 'red' }}>Error: {error}</div>;

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <div className="heading-row">
          <h1 className="heading">UPYOG Property Tax Dashboard</h1>
        </div>

        <div className="top-bar">
          <TenantFilter
            tenants={tenants}
            selectedTenant={selectedTenant}
            setSelectedTenant={setSelectedTenant}
          />
        </div>

        <div className="kpi-grid">
          <TopCityCard city={topCity.city} amount={topCity.amount} />
        </div>

        <KPISection kpis={kpis} />

        <CollectionChart data={collectionChartData} />

        <StatusChart data={statusChartData} />

        <PropertyTable data={filteredData} />

        <ChatAssistant summary={summary} />
      </div>
    </div>
  );
}

export default App;
