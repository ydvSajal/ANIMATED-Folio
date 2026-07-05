import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import './index.css';
import App from './App.jsx';

const antdTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#F598F2',
    colorLink: '#F598F2',
    colorBgBase: '#000000',
    colorBgContainer: 'rgba(255,255,255,0.05)',
    colorBgElevated: '#0a0a0a',
    colorBorder: 'rgba(255,255,255,0.15)',
    colorBorderSecondary: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    borderRadiusLG: 16,
    fontFamily: "'Figtree', sans-serif",
    colorTextBase: '#ffffff',
  },
  components: {
    Card: { colorBgContainer: 'rgba(255,255,255,0.05)' },
    Button: { primaryShadow: 'none', controlHeight: 42 },
    Input: { colorBgContainer: 'rgba(0,0,0,0.6)', activeBorderColor: '#F598F2', hoverBorderColor: '#F598F2' },
    Modal: { colorBgElevated: '#0a0a0a' },
  },
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider theme={antdTheme}>
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
);
