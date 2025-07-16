import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './styles.css';

import { TaskManagementApp } from './TaskManagementApp'
import { AppTheme } from './theme';
import { Provider } from 'react-redux';
import { store } from './store';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { getEnvVariables } from './helpers';
const { VITE_GOOGLE_CLIENT_ID } = getEnvVariables();


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={VITE_GOOGLE_CLIENT_ID}>      
      <Provider store={store}>
        <AppTheme>
          <TaskManagementApp />
        </AppTheme>
      </Provider>
    </GoogleOAuthProvider>
  </StrictMode>,
)
