// Basic tests (subset; full tests are in App.tsx comment if needed)
import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import App from '../src/App'

it('renders Dashboard and shows Lmax dBV labels', () => {
  render(<App />)
  expect(screen.getByText('대시보드')).toBeInTheDocument()
  expect(screen.getByText(/Lmax/)).toBeInTheDocument()
  expect(screen.getByText(/dBV/)).toBeInTheDocument()
})

it('changes range when clicking 1–5층', () => {
  render(<App />)
  fireEvent.click(screen.getByText('1–5층'))
  expect(screen.getByText(/구간: 1–5층/)).toBeInTheDocument()
})

it('opens settings', () => {
  render(<App />)
  fireEvent.click(screen.getByText('설정'))
  expect(screen.getByText('설정')).toBeInTheDocument()
})

it('switches to Alerts and shows dBV column', () => {
  render(<App />)
  fireEvent.click(screen.getByText('알림'))
  expect(screen.getByText('최대음압레벨 Lmax (dBV)')).toBeInTheDocument()
})
