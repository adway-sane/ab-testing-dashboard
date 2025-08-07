# Interactive A/B Testing Dashboard

A modern, interactive dashboard for visualizing A/B testing metrics including CTR (Click-Through Rate), bounce rate, and retention across user cohorts. Built with Next.js, Chart.js, and Express.js.

![Dashboard Preview](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=A/B+Testing+Dashboard)

## 🚀 Features

- **Real-time Metrics Visualization**: Interactive charts for CTR, bounce rate, and retention metrics
- **Test Group Comparison**: Side-by-side performance analysis of control and variant groups
- **Time Series Analysis**: Track performance trends over time with interactive line charts
- **User Cohort Analysis**: Detailed breakdown of user segments with color-coded performance indicators
- **Conversion Funnel**: Visual representation of user journey through conversion stages
- **Responsive Design**: Modern, mobile-friendly interface built with Tailwind CSS
- **Mock Data Simulation**: Backend API that generates realistic A/B testing data

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **Backend**: Express.js with CORS and security middleware
- **Icons**: Lucide React
- **Development**: ESLint, Nodemon, Concurrently

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ab-testing-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development servers**
   ```bash
   npm run dev
   ```
   This will start both the frontend (Next.js) and backend (Express.js) servers concurrently.

## 🖥️ Usage

### Development

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only the Next.js frontend
- `npm run dev:backend` - Start only the Express.js backend
- `npm run build` - Build the Next.js application for production
- `npm run start` - Start the Next.js production server
- `npm run start:backend` - Start the Express.js production server
- `npm run lint` - Run ESLint

### API Endpoints

- `GET /api/ab-testing/overview` - Get summary metrics and test group data
- `GET /api/ab-testing/cohorts` - Get user cohort analysis data
- `GET /api/ab-testing/time-series` - Get time series performance data
- `GET /api/ab-testing/funnel` - Get conversion funnel data
- `GET /api/ab-testing/metrics/:testGroup` - Get specific test group metrics
- `GET /api/health` - Health check endpoint

## 📊 Dashboard Components

### 1. **Metrics Cards**
- Total Users
- Total Tests
- Active Tests
- Overall Conversion Rate

### 2. **Test Groups Performance**
- Bar chart comparing CTR, bounce rate, and retention across test groups
- Interactive tooltips with detailed metrics

### 3. **Performance Over Time**
- Line chart showing trends for different test groups
- Switchable metrics (CTR, Bounce Rate, Retention)
- 30-day historical data

### 4. **User Cohort Analysis**
- Tabular view of user segments
- Color-coded performance indicators
- Sortable columns with user counts

### 5. **Conversion Funnel Analysis**
- Visual funnel representation
- Switchable between test groups
- Dropoff percentage calculations
- Summary statistics

## 🎨 Design Features

- **Modern UI**: Clean, professional design with subtle shadows and rounded corners
- **Color Coding**: Intuitive color schemes for different metrics and performance levels
- **Responsive Layout**: Adapts seamlessly to different screen sizes
- **Interactive Elements**: Hover effects, clickable buttons, and smooth transitions
- **Loading States**: Elegant loading indicators and error handling

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory for custom configuration:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
PORT=5000
```

### Customizing Mock Data

The backend generates realistic mock data for A/B testing scenarios. You can modify the data generation logic in `server/index.js` to match your specific testing requirements.

## 🚀 Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default Next.js settings

### Backend (Railway/Heroku)

1. Create a new project on your preferred platform
2. Connect your GitHub repository
3. Set the start command to `npm run start:backend`
4. Update the frontend API URL to point to your deployed backend

## 📈 Future Enhancements

- [ ] Real-time data updates with WebSocket connections
- [ ] Statistical significance calculations
- [ ] Export functionality for charts and data
- [ ] Custom date range selection
- [ ] User authentication and role-based access
- [ ] Integration with popular A/B testing platforms
- [ ] Advanced filtering and search capabilities
- [ ] Email alerts for significant changes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Chart.js for excellent charting capabilities
- Next.js team for the amazing React framework
- Tailwind CSS for beautiful, utility-first styling
- Lucide for clean, consistent icons

---

**Built with ❤️ for better A/B testing insights**