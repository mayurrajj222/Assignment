/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Provider } from 'react-redux';
import { store } from '../src/store/store';
import App from '../App';

const AppWithProvider = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<AppWithProvider />);
  });
});
