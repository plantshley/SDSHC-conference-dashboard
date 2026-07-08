import './StatsCard.css'

export default function StatsCard({ title, value, subtitle, icon, highlighted = false }) {
  const isImage = typeof icon === 'string' && /\.(png|jpe?g|svg|webp)$/i.test(icon)
  return (
    <div className={`stats-card ${highlighted ? 'highlighted' : ''}`}>
      <div className="stats-card-icon">
        {isImage ? <img src={icon} alt="" className="stats-card-icon-img" /> : icon}
      </div>
      <div className="stats-card-content">
        <h3 className="stats-card-title">{title}</h3>
        <p className="stats-card-value">{value}</p>
        {subtitle && <p className="stats-card-subtitle">{subtitle}</p>}
      </div>
    </div>
  )
}
