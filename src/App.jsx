import { useState, useEffect } from 'react'
import Papa from 'papaparse'
import './App.css'
import 'leaflet/dist/leaflet.css'
import StatsCard from './components/StatsCard'
import NavButton from './components/NavButton'
import OverviewSection from './components/OverviewSection'
import DemographicsSection from './components/DemographicsSection'
import ImpactSection from './components/ImpactSection'
import TopicsSection from './components/TopicsSection'
import TechnicianSection from './components/TechnicianSection'
import GeographySection from './components/GeographySection'
import ThemeControls from './components/ThemeControls'
import BackToTop from './components/BackToTop'

function App() {
  const [activeSection, setActiveSection] = useState('overview')
  const [surveyData, setSurveyData] = useState([])
  const [geoStateOverall, setGeoStateOverall] = useState([])
  const [geoStateByEvent, setGeoStateByEvent] = useState([])
  const [geoCityOverall, setGeoCityOverall] = useState([])
  const [geoCityByEvent, setGeoCityByEvent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    try {
      const [survey, stateOverall, stateByEvent, cityOverall, cityByEvent] = await Promise.all([
        loadCSV(import.meta.env.BASE_URL + '2022-2026/soil_health_survey_enhanced_2026_upgrade.csv'),
        loadCSV(import.meta.env.BASE_URL + '2022-2026/arcgis_state_overall.csv'),
        loadCSV(import.meta.env.BASE_URL + '2022-2026/arcgis_state_by_event.csv'),
        loadCSV(import.meta.env.BASE_URL + '2022-2026/arcgis_city_overall.csv'),
        loadCSV(import.meta.env.BASE_URL + '2022-2026/arcgis_city_by_event.csv'),
      ])

      console.log('Survey data loaded:', survey.length, 'rows')
      console.log('Sample survey row:', survey[0])
      console.log('Sample columns:', Object.keys(survey[0] || {}))

      setSurveyData(survey)
      setGeoStateOverall(stateOverall)
      setGeoStateByEvent(stateByEvent)
      setGeoCityOverall(cityOverall)
      setGeoCityByEvent(cityByEvent)
      setLoading(false)
    } catch (error) {
      console.error('Error loading data:', error)
      setLoading(false)
    }
  }

  const loadCSV = (path) => {
    return new Promise((resolve, reject) => {
      Papa.parse(path, {
        download: true,
        header: true,
        dynamicTyping: true,
        complete: (results) => resolve(results.data),
        error: (error) => reject(error)
      })
    })
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading conference data...</p>
      </div>
    )
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-actions">
          <ThemeControls />
        </div>
        <div className="header-content">
          <img src={import.meta.env.BASE_URL + "sdshc-logo.png"} alt="SDSHC Logo" className="header-logo" />
          <div className="header-text">
            <h1>Soil Health Conference & Annual Meeting<br />Impact Dashboard (2022-2026)</h1>
            <p className="subtitle">
              <a href="https://www.sdsoilhealthcoalition.org/" target="_blank" rel="noopener noreferrer" className="coalition-link">
                <span className="conservation-hover-group">
                  South Dakota Soil Health Coalition
                  <span className="conservation-emoji conservation-emoji-1">🌾</span>
                  <span className="conservation-emoji conservation-emoji-2">🌱</span>
                  <span className="conservation-emoji conservation-emoji-3">🚜</span>
                  <span className="conservation-emoji conservation-emoji-4">💧</span>
                </span>
              </a>
            </p>
          </div>
          <img src={import.meta.env.BASE_URL + "sdshc-logo.png"} alt="SDSHC Logo" className="header-logo" />
        </div>
      </header>

      {/* Hero Stats */}
      <section style={{ background: 'var(--surface)', padding: '20px 0 16px 0', boxShadow: '0 2px 8px var(--shadow-sm)' }}>
        <div className="dashboard-content">
          <div className="stats-grid">
            <StatsCard
              title="Total Registrations"
              value="1,656"
              subtitle="from years 2022-2026"
              icon={import.meta.env.BASE_URL + "ticket.png"}
            />
            <StatsCard
              title="High Satisfaction"
              value="91%"
              subtitle="334 of 366 respondents ranked ≥4 out of 5 stars"
              icon={import.meta.env.BASE_URL + "satisfied.png"}
            />
            <StatsCard
              title="Knowledge Gain"
              value="85%"
              subtitle="312 of 366 respondents ranked ≥3 out of 4 stars"
              icon={import.meta.env.BASE_URL + "learn.png"}
            />
            <StatsCard
              title="Likely to Implement"
              value="97%"
              subtitle="321 of 332 respondents likely or very likely to make changes to operations"
              icon={import.meta.env.BASE_URL + "implement.png"}
            />
          </div>
          <p style={{
            marginTop: '12px',
            marginBottom: '0',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            fontStyle: 'italic',
            textAlign: 'center'
          }}>
            Note: Registration and attendance numbers may not reflect all attendees such as students, youth, and walk-ins.
          </p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <nav style={{
        background: 'var(--surface-alt)',
        padding: '20px 0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 8px var(--shadow-sm)'
      }}>
        <div style={{
          maxWidth: '2000px',
          margin: '0 auto',
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          padding: '0 60px'
        }}>
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'demographics', label: 'Demographics' },
            { id: 'impact', label: 'Impact Metrics' },
            { id: 'topics', label: 'Topic Trends' },
            { id: 'technician', label: 'Technician Program' },
            { id: 'geography', label: 'Geographic Reach' }
          ].map(tab => (
            <NavButton
              key={tab.id}
              label={tab.label}
              active={activeSection === tab.id}
              onClick={() => setActiveSection(tab.id)}
            />
          ))}
        </div>
      </nav>

      {/* Content Sections */}
      <div className="dashboard-content">
        {activeSection === 'overview' && <OverviewSection surveyData={surveyData} />}
        {activeSection === 'demographics' && <DemographicsSection surveyData={surveyData} />}
        {activeSection === 'impact' && <ImpactSection surveyData={surveyData} />}
        {activeSection === 'topics' && <TopicsSection surveyData={surveyData} />}
        {activeSection === 'technician' && <TechnicianSection surveyData={surveyData} />}
        {activeSection === 'geography' && (
          <GeographySection
            geoStateOverall={geoStateOverall}
            geoStateByEvent={geoStateByEvent}
            geoCityOverall={geoCityOverall}
            geoCityByEvent={geoCityByEvent}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; 2026 South Dakota Soil Health Coalition | Dashboard built with conference survey & registration data (2022-2026)</p>
        <p>For more information: <a href="https://www.sdsoilhealthcoalition.org">sdsoilhealthcoalition.org</a> | Contact: ashley@sdsoil.org</p>
      </footer>

      <BackToTop />
    </div>
  )
}

export default App
