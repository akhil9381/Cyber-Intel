// src/App.js - Step 2: Add ThreatSummary component
import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  Tabs, 
  Tab, 
  Container,
  CssBaseline,
  ThemeProvider,
  createTheme
} from '@mui/material';
import { 
  Dashboard as DashboardIcon, 
  Security, 
  BugReport, 
  Timeline,
  Psychology,
  Api
} from '@mui/icons-material';

// Import all components
import Dashboard from './components/Dashboard';
import RoleBasedDashboard from './components/RoleBasedDashboard';
import VulnerabilityAnalyzer from './components/VulnerabilityAnalyzer';
import ThreatSimulator from './components/ThreatSimulator';
import APIIntegration from './components/APIIntegration';

// Create a dark cyber theme with animations
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00e676', // Cyber green
      light: '#66ffa6',
      dark: '#00b248',
    },
    secondary: {
      main: '#ff4081', // Cyber pink
      light: '#ff79b0',
      dark: '#c60055',
    },
    background: {
      default: '#0a0a0a', // Deep black
      paper: '#1a1a1a', // Dark gray
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
    },
    error: {
      main: '#ff1744',
    },
    warning: {
      main: '#ff9800',
    },
    info: {
      main: '#2196f3',
    },
    success: {
      main: '#4caf50',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 25px rgba(0, 230, 118, 0.3)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 230, 118, 0.1)',
        },
      },
    },
  },
});

function App() {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tabs = [
    { 
      label: 'Main Dashboard', 
      icon: <DashboardIcon />, 
      component: <Dashboard /> 
    },
    { 
      label: 'Role-Based Views', 
      icon: <Security />, 
      component: <RoleBasedDashboard /> 
    },
    { 
      label: 'Vulnerability Analyzer', 
      icon: <BugReport />, 
      component: <VulnerabilityAnalyzer /> 
    },
    { 
      label: 'Threat Simulator', 
      icon: <Timeline />, 
      component: <ThreatSimulator /> 
    },
    { 
      label: 'API Integration', 
      icon: <Api />, 
      component: <APIIntegration /> 
    }
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.1); }
            100% { opacity: 1; transform: scale(1); }
          }
          @keyframes glow {
            0% { box-shadow: 0 0 5px rgba(0, 230, 118, 0.3); }
            50% { box-shadow: 0 0 20px rgba(0, 230, 118, 0.6); }
            100% { box-shadow: 0 0 5px rgba(0, 230, 118, 0.3); }
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-in {
            animation: slideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .animate-glow {
            animation: glow 3s ease-in-out infinite;
          }
        `}
      </style>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" elevation={0}>
          <Toolbar sx={{ minHeight: 64 }}>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2,
              background: 'linear-gradient(135deg, #00e676 0%, #00b248 100%)',
              borderRadius: 2,
              padding: '8px 16px',
              marginRight: 3
            }}>
              <Psychology sx={{ fontSize: 28, color: '#000' }} />
              <Typography variant="h6" sx={{ 
                fontWeight: 800, 
                color: '#000',
                letterSpacing: '-0.02em',
                fontSize: '1.1rem'
              }}>
                CyberIntel
              </Typography>
            </Box>
            <Typography variant="h6" component="div" sx={{ 
              flexGrow: 1, 
              fontWeight: 700,
              background: 'linear-gradient(135deg, #00e676 0%, #66ffa6 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '1.3rem'
            }}>
              AI-Powered Threat Intelligence Platform
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2,
              background: 'rgba(0, 230, 118, 0.1)',
              borderRadius: 2,
              padding: '8px 16px',
              border: '1px solid rgba(0, 230, 118, 0.2)'
            }}>
              <Box sx={{ 
                width: 8, 
                height: 8, 
                borderRadius: '50%', 
                background: '#00e676',
                animation: 'pulse 2s infinite'
              }} />
              <Typography variant="caption" sx={{ 
                fontWeight: 600,
                color: '#00e676'
              }}>
                LIVE • AI-ACTIVE • REAL-TIME
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>

        <Box sx={{ 
          borderBottom: '1px solid rgba(0, 230, 118, 0.1)', 
          background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
          backdropFilter: 'blur(20px)'
        }}>
          <Container maxWidth="xl">
            <Tabs 
              value={activeTab} 
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ 
                minHeight: 56,
                '& .MuiTab-root': {
                  minHeight: 56,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: '#b0b0b0',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    color: '#00e676',
                    transform: 'translateY(-2px)',
                  },
                  '&.Mui-selected': {
                    color: '#00e676',
                    fontWeight: 700,
                  }
                },
                '& .MuiTabs-indicator': {
                  background: 'linear-gradient(135deg, #00e676 0%, #66ffa6 100%)',
                  height: 3,
                  borderRadius: '2px 2px 0 0'
                }
              }}
            >
              {tabs.map((tab, index) => (
                <Tab 
                  key={index}
                  icon={tab.icon}
                  label={tab.label}
                  iconPosition="start"
                />
              ))}
            </Tabs>
          </Container>
        </Box>

        <Container maxWidth="xl" sx={{ paddingTop: 3, paddingBottom: 3 }}>
          {tabs[activeTab].component}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;