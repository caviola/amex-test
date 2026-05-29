import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Accordion from './components/Accordion'
import AccordionItem from './components/AccordionItem'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Accordion>
      <AccordionItem id="item-1" title="Item 1">
        Content for panel one
      </AccordionItem>
      <AccordionItem id="item-2" title="Item 2">
        Content for panel two
      </AccordionItem>
      <AccordionItem id="item-3" title="Item 3">
        Content for panel three
      </AccordionItem>
    </Accordion>
  </StrictMode>,
)
