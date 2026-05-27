import React from 'react'

const Accordion = ({ children, shouldAllowMultipleExpanded = true }) => {
  // A simple boolean array to track the collapse/expand state of each panel.
  const [expandedState, setExpandedState] = React.useState(
    Array(children.length).fill(false),
  )

  const handleToggle = (index) => {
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
        if (React.isValidElement(child)) {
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
