# UPYOG Property Tax Dashboard

A React-based dashboard for property tax analytics with AI-powered chat assistant.

## Features

- **Dashboard Overview**: View key performance indicators (KPIs) and metrics
- **Property Analytics**: Visualize collections and approval status by city
- **Property Records**: Browse and filter property data
- **AI Chat Assistant**: Ask questions about property tax data using Gemini AI
- **City Filtering**: Filter data by specific cities/tenants
- **Responsive Design**: Works on desktop and mobile devices

## Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure the Gemini API key:
   - Get an API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a `.env` file in the project root:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── ChatAssistant.jsx      # AI chat interface
│   ├── CollectionChart.jsx    # Collection visualization
│   ├── KPICard.jsx            # KPI display component
│   ├── KPISection.jsx         # KPI grid container
│   ├── PropertyTable.jsx       # Property records table
│   ├── Sidebar.jsx            # Navigation sidebar
│   ├── StatusChart.jsx        # Status visualization
│   ├── TenantFilter.jsx       # City/tenant filter
│   └── TopCityCard.jsx        # Top performing city card
├── utils/
│   └── analytics.js           # Analytics utilities
├── api.js                     # Gemini AI API integration
├── App.jsx                    # Main app component
├── App.css                    # Component styles
├── index.css                  # Global styles
└── main.jsx                   # Entry point
```

## Components Overview

### ChatAssistant
AI-powered chat interface for asking questions about property tax data. Uses Google's Gemini API to provide intelligent responses based on the data summary.

### KPI Section
Displays key metrics:
- Total Properties Registered
- Total Properties Approved
- Total Properties Rejected
- Total Collection (in INR)

### Charts
- **Collection Chart**: Shows total collection per city
- **Status Chart**: Compares approved, rejected, and pending properties by city

### Property Table
Displays detailed property records with filtering by city.

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Data Source

Property data is loaded from `public/properties.json`. Each property record includes:
- Property ID
- Tenant (City)
- Owner Name
- Property Type
- Ward
- Area (sq ft)
- Status (Approved, Rejected, Pending)
- Annual Tax (INR)
- Collection (INR)
- Registration Date
- Floor Count
- Address

## Styling

The dashboard uses CSS variables for theming:
- Light theme (default)
- Dark theme support

Color scheme:
- Primary: #2563eb (Blue)
- Background: #f3f4f6 (Light Gray)
- Card: #ffffff (White)
- Text: #111827 (Dark Gray)

## Technologies Used

- **React**: UI library
- **Vite**: Build tool and dev server
- **Axios**: HTTP client for API calls
- **Recharts**: Chart visualization library
- **Google Gemini AI**: Natural language AI

## Troubleshooting

### Chat Assistant not working
- Ensure `VITE_GEMINI_API_KEY` is set correctly in `.env`
- Restart the dev server after updating `.env`
- Check browser console for API errors

### Data not loading
- Verify `public/properties.json` exists and is valid JSON
- Check network tab in browser dev tools

### Styling issues
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure all CSS variables are defined in `:root`

## Author

UPYOG Property Tax Dashboard Assessment Project.