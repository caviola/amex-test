export default function AccordionItem({
  id,
  title,
  onToggle,
  children,
  isExpanded = false,
}) {
  return (
    <div>
      <div>
        <span id={`${id}-header`}>{title}</span>&nbsp;
        <button
          aria-expanded={isExpanded}
          aria-controls={`${id}-content`}
          onClick={onToggle}
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>

      <section
        id={`${id}-content`}
        role="region"
        aria-labelledby={`${id}-header`}
      >
        {isExpanded && children}
      </section>
    </div>
  )
}
