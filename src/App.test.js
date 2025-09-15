// src/App.test.js - Simple test to check if App renders
import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app without crashing', () => {
  render(<App />);
  // Just check if something renders
  expect(document.body).toBeInTheDocument();
});