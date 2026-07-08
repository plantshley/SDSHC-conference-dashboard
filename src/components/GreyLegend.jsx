// Custom Recharts <Legend content> renderer.
// Recharts 3 ignores the Legend `payload` prop when the chart has data children,
// so we render our own ordered, grey-swatch legend to control both order and color.
export default function GreyLegend({ items }) {
  return (
    <ul style={{
      listStyle: 'none',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '20px',
      padding: 0,
      margin: 0,
      fontSize: '13px',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }}>
      {items.map((it) => (
        <li key={it.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            display: 'inline-block',
            width: '12px',
            height: '12px',
            backgroundColor: it.color,
            borderRadius: '2px'
          }}></span>
          {it.label}
        </li>
      ))}
    </ul>
  )
}
