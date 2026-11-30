import PropertyRow from './PropertyRow.jsx'

export default function PropertyTable({ rows }) {
  return (
    <table className="table table-striped table-hover table-bordered border-light">
      <thead>
        <tr>
          <th scope="col">Property</th>
          <th scope="col">Value</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, value]) => (
          <PropertyRow key={label} label={label} value={value} />
        ))}
      </tbody>
    </table>
  )
}
