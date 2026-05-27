import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Accordion from './components/Accordion/Accordion'
import AccordionItem from './components/AccordionItem/AccordionItem'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Accordion>
      <AccordionItem title="Item 1">Content for panel one</AccordionItem>
      <AccordionItem title="Item 2">Content for panel two</AccordionItem>
      <AccordionItem title="Item 3">Content for panel three</AccordionItem>
    </Accordion>
  </StrictMode>,
)
