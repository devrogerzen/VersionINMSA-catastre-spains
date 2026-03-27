export const SkeletonRows = ({ rows = 8, cols = 10 }) =>
  Array.from({ length: rows }).map((_, i) => (
    <tr key={i} className="table-skeleton-row">
      {Array.from({ length: cols }).map((_, j) => (
        <td key={j}>
          <div
            className="skeleton-cell"
            style={{ width: `${60 + Math.random() * 40}%` }}
          />
        </td>
      ))}
    </tr>
  ));
