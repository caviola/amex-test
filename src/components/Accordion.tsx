import React from 'react'
import { type AccordionItemProps } from './AccordionItem'

export interface AccordionProps {
  children?: React.ReactNode
  shouldAllowMultipleExpanded?: boolean
}

const Accordion = ({
  children,
  shouldAllowMultipleExpanded = true,
}: AccordionProps) => {
  // A simple boolean array to track the collapse/expand state of each panel.
  const [expandedState, setExpandedState] = React.useState(
    Array(React.Children.count(children)).fill(false),
  )

  const handleToggle = (index: number) => {
    if (shouldAllowMultipleExpanded) {
      // Toggle the clicked panel without affecting others.
      setExpandedState((prevState) =>
        prevState.map((isExpanded, i) =>
          i === index ? !isExpanded : isExpanded,
        ),
      )
    } else {
      // Toggle the clicked panel and collapse all others.
      setExpandedState((prevState) =>
        prevState.map((isExpanded, i) => (i === index ? !isExpanded : false)),
      )
    }
  }

  return (
    <div>
      <h2>Accordion</h2>
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement<AccordionItemProps>(child)) {
          return React.cloneElement(child, {
            isExpanded: expandedState[index],
            onToggle: () => handleToggle(index),
          })
        }
        return child
      })}
    </div>
  )
}

export default Accordion
