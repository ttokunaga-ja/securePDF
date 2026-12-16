import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { ApiKeyDialog } from './ApiKeyDialog'

it('only reports a format error for nonempty invalid keys', () => {
  render(<ApiKeyDialog open onClose={() => {}} />)
  const field = screen.getByLabelText('APIキー')
  expect(field.getAttribute('aria-invalid')).not.toBe('true')
  expect(screen.getByRole('link', { name: 'APIキーを取得' })).toBeTruthy()
  fireEvent.change(field, { target: { value: 'invalid' } })
  expect(field.getAttribute('aria-invalid')).toBe('true')
  expect(screen.getByText(/APIキーの形式/)).toBeTruthy()
  fireEvent.change(field, { target: { value: '' } })
  expect(field.getAttribute('aria-invalid')).not.toBe('true')
})
