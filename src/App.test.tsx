import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('muestra el título DevQuiz RD', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: 'DevQuiz RD' }),
    ).toBeInTheDocument()
  })
})
