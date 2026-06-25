import './stats.css'

export default function Stats(){
  const items = [
    { label: 'Innovations', value: '120+' },
    { label: 'Farmers Impacted', value: '50k+' },
    { label: 'Districts', value: '300+' },
    { label: 'Partners', value: '200+' },
  ]
  return (
    <section className="stats">
      <div className="stats-inner">
        {items.map((x) => (
          <div key={x.label}>
            <div className="value">{x.value}</div>
            <div className="label">{x.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
