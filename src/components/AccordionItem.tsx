export interface AccordionItemProps {
  id: string
  title: string
  onToggle?: () => void
  isExpanded?: boolean
  children?: React.ReactNode
}

export default function AccordionItem({
  id,
  title,
  onToggle,
  children,
  isExpanded = false,
}: AccordionItemProps) {
  return (
    <div>
      <div>
        <button
          aria-expanded={isExpanded}
          aria-controls={`${id}-content`}
          onClick={onToggle}
        >
          <span id={`${id}-header`}>{title}</span>
        </button>
      </div>
      <div id={`${id}-content`} role="region" aria-labelledby={`${id}-header`}>
        {isExpanded && children}
      </div>
    </div>
  )
}
