import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import TopicInterestHeatmap from './TopicInterestHeatmap'
import TopicEvolutionNetwork from './TopicEvolutionNetwork'
import YearFilter from './YearFilter'
import InfoPopover from './InfoPopover'
import { getTopicColor, darkenColor } from '../constants/topicColors'
import { TOPIC_CATEGORY_DEFINITIONS } from '../constants/definitions'

export default function TopicsSection({ surveyData }) {
  const [selectedYear, setSelectedYear] = useState('all')

  const availableYears = [...new Set(surveyData
    .map(row => String(row.year))
    .filter(y => /^\d{4}$/.test(y)))].sort()

  const filteredData = selectedYear === 'all'
    ? surveyData
    : surveyData.filter(row => String(row.year) === selectedYear)

  // Count topic interests from Interest_Categories (semicolon-separated)
  const topicCounts = {}
  filteredData.forEach(row => {
    if (row.Interest_Categories) {
      const topics = row.Interest_Categories.split(';').map(t => t.trim())
      topics.forEach(topic => {
        if (topic && topic !== 'NA') {
          topicCounts[topic] = (topicCounts[topic] || 0) + 1
        }
      })
    }
  })

  const totalResponses = filteredData.length

  const topicPopularityData = Object.entries(topicCounts)
    .map(([topic, count]) => ({
      topic,
      count,
      percentage: ((count / totalResponses) * 100).toFixed(1)
    }))
    .sort((a, b) => b.count - a.count)
    // Show all topics

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      const topicColor = getTopicColor(data.topic, topicPopularityData.findIndex(t => t.topic === data.topic))
      const darkColor = darkenColor(topicColor)
      return (
        <div className="custom-tooltip">
          <p className="tooltip-title" style={{ color: darkColor }}><strong>{data.topic}</strong></p>
          <p style={{ color: darkColor, fontWeight: 500 }}>{data.count} mentions ({data.percentage}%)</p>
          {data.topic === 'Other Topics' && (
            <p style={{ color: darkColor, fontSize: '11px', marginTop: '4px', fontStyle: 'italic', fontWeight: 400 }}>
              Miscellaneous topics that don't fit the other categories
            </p>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <section>
      <h2>
        Topic Trends & Interest
        <InfoPopover
          label="Topic category definitions"
          title="Topic Category Definitions"
          items={TOPIC_CATEGORY_DEFINITIONS}
        />
      </h2>
      <p style={{ fontSize: '13px', fontStyle: 'italic', color: 'var(--text-secondary)', marginTop: '-12px', marginBottom: '20px' }}>
        Counts and percentages based on survey response data.
      </p>

      <YearFilter years={availableYears} selected={selectedYear} onChange={setSelectedYear} />

      <div className="chart-section">
        <h3>Topic Popularity</h3>
        <ResponsiveContainer width="100%" height={800}>
          <BarChart data={topicPopularityData} margin={{ top: 5, right: 30, left: 80, bottom: 40 }} layout="vertical" barSize={40} barCategoryGap={10}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              type="number"
              label={{ value: '% of Respondents', position: 'insideBottom', offset: -5 }}
              style={{ fontSize: '11px' }}
            />
            <YAxis
              type="category"
              dataKey="topic"
              width={250}
              style={{ fontSize: '13px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="percentage" name="Interest Level">
              {topicPopularityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getTopicColor(entry.topic, index)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <TopicInterestHeatmap surveyData={filteredData} />

      <TopicEvolutionNetwork surveyData={filteredData} />

      <div className="insights-box" style={{
        background: 'var(--insight-gradient)',
        color: 'var(--text-primary)',
        padding: '32px',
        borderRadius: '12px',
        marginTop: '32px',
        boxShadow: '0 2px 8px var(--shadow-sm)',
        borderLeft: '6px solid var(--insight-border)'
      }}>
        <h3 style={{ color: 'var(--accent-strong)', marginBottom: '20px' }}>Key Insights</h3>
        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
          <li style={{ marginBottom: '16px', paddingLeft: '32px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, fontSize: '22px' }}>🔄</span>
            <strong style={{ color: 'var(--accent-strong)' }}>Shifting Priorities:</strong> Livestock Integration & Grazing and Cover Crops largely dominated interest from 2022-24, but are now being challenged by Soil Biology & Microbiology and Economics & Financial topics in recent years.
          </li>
          <li style={{ marginBottom: '16px', paddingLeft: '32px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, fontSize: '22px' }}>📈</span>
            <strong style={{ color: 'var(--accent-strong)' }}>Trending Up:</strong> Interest in Soil Testing & Monitoring jumped 2- to 10-fold in 2026, with Economics & Financial and Soil Biology & Microbiology also climbing notably.
          </li>
          <li style={{ marginBottom: '16px', paddingLeft: '32px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, fontSize: '22px' }}>🧩</span>
            <strong style={{ color: 'var(--accent-strong)' }}>Broadening Scope:</strong> Interest in "Other Topics" has declined in recent years, a sign the conference is covering more of the specialized subjects attendees care about.
          </li>
          <li style={{ marginBottom: '16px', paddingLeft: '32px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, fontSize: '22px' }}>👥</span>
            <strong style={{ color: 'var(--accent-strong)' }}>Audience-Specific Interests:</strong> Nearly all attendee types share strong interest in Livestock Integration & Grazing and Soil Biology & Microbiology, while Nutrient Management interest is driven mainly by Agricultural Producers and Gardening & Urban Ag by Conservation Professionals.
          </li>
        </ul>
      </div>
    </section>
  )
}
