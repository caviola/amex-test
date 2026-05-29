import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Accordion, { type AccordionProps } from './Accordion'
import AccordionItem from './AccordionItem'

function renderWithUser(ui: React.ReactElement) {
  return {
    user: userEvent.setup(),
    ...render(ui),
  }
}

function TestAccordionWithPanels(props: AccordionProps) {
  return (
    <Accordion {...props}>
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
  )
}

describe('Accordion', () => {
  test('renders accordion with multiple panels', () => {
    render(<TestAccordionWithPanels />)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(3)
    expect(screen.queryByText('Content for panel one')).toBeNull()
    expect(screen.queryByText('Content for panel two')).toBeNull()
    expect(screen.queryByText('Content for panel three')).toBeNull()
  })

  test('shows content for the clicked panel and hides the rest', async () => {
    const { user } = renderWithUser(<TestAccordionWithPanels />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[1])
    expect(screen.getByText('Content for panel two')).toBeVisible()
    expect(screen.queryByText('Content for panel one')).toBeNull()
    expect(screen.queryByText('Content for panel three')).toBeNull()
  })

  test('hides content when an expanded panel is clicked again', async () => {
    const { user } = renderWithUser(<TestAccordionWithPanels />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[2])
    expect(screen.getByText('Content for panel three')).toBeVisible()
    await user.click(buttons[2])
    expect(screen.queryByText('Content for panel three')).toBeNull()
  })

  test('can expand multiple panels at the same time by default', async () => {
    const { user } = renderWithUser(<TestAccordionWithPanels />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[0])
    await user.click(buttons[2])
    expect(screen.getByText('Content for panel one')).toBeVisible()
    expect(screen.queryByText('Content for panel two')).toBeNull()
    expect(screen.getByText('Content for panel three')).toBeVisible()
  })

  describe('when shouldAllowMultipleExpanded is false', () => {
    test('only one panel is visible at a time', async () => {
      const { user } = renderWithUser(
        <TestAccordionWithPanels shouldAllowMultipleExpanded={false} />,
      )
      const buttons = screen.getAllByRole('button')
      await user.click(buttons[0])
      expect(screen.getByText('Content for panel one')).toBeVisible()
      await user.click(buttons[2])
      expect(screen.getByText('Content for panel three')).toBeVisible()
      expect(screen.queryByText('Content for panel one')).toBeNull()
    })
  })

  describe('accessibility', () => {
    test('each button has aria-controls pointing to its content region', () => {
      render(<TestAccordionWithPanels />)
      const buttons = screen.getAllByRole('button')
      buttons.forEach((button) => {
        const controlsId = button.getAttribute('aria-controls')
        expect(controlsId).toBeTruthy()
        expect(document.getElementById(controlsId!)).toBeInTheDocument()
      })
    })

    test('content regions have aria-labelledby pointing back to their header', () => {
      render(<TestAccordionWithPanels />)
      const regions = screen.getAllByRole('region', { hidden: true })
      regions.forEach((region) => {
        const labelledBy = region.getAttribute('aria-labelledby')
        expect(labelledBy).toBeTruthy()
        expect(document.getElementById(labelledBy!)).toBeInTheDocument()
      })
    })
  })
})
