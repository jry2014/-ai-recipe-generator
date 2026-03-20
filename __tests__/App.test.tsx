import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import App from '../App';

describe('App', () => {
  it('renders title', () => {
    const {getByText} = render(<App />);
    expect(getByText('Codemagic CI/CD')).toBeTruthy();
  });

  it('starts counter at 0', () => {
    const {getByText} = render(<App />);
    expect(getByText('0')).toBeTruthy();
  });

  it('increments counter', () => {
    const {getByAccessibilityLabel, getByText} = render(<App />);
    fireEvent.press(getByAccessibilityLabel('Increment'));
    expect(getByText('1')).toBeTruthy();
  });

  it('decrements counter', () => {
    const {getByAccessibilityLabel, getByText} = render(<App />);
    fireEvent.press(getByAccessibilityLabel('Increment'));
    fireEvent.press(getByAccessibilityLabel('Increment'));
    fireEvent.press(getByAccessibilityLabel('Decrement'));
    expect(getByText('1')).toBeTruthy();
  });

  it('resets counter', () => {
    const {getByAccessibilityLabel, getByText} = render(<App />);
    fireEvent.press(getByAccessibilityLabel('Increment'));
    fireEvent.press(getByAccessibilityLabel('Increment'));
    fireEvent.press(getByAccessibilityLabel('Increment'));
    fireEvent.press(getByText('Reset'));
    expect(getByText('0')).toBeTruthy();
  });
});
