/**
 * Standard masked line reveal markup (.h-line / .h-inner).
 */
export default function RevealText({
  as: Tag = 'span',
  lines,
  children,
  className = '',
}) {
  if (lines?.length) {
    return (
      <Tag className={className}>
        {lines.map((line) => (
          <span key={line} className="h-line">
            <span className="h-inner">{line}</span>
          </span>
        ))}
      </Tag>
    )
  }

  return (
    <Tag className={className}>
      <span className="h-line">
        <span className="h-inner">{children}</span>
      </span>
    </Tag>
  )
}
