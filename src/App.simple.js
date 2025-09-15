// src/App.simple.js - Simple diagnostic version
import React from 'react';
import { Box, Typography, Container, Paper } from '@mui/material';

function AppSimple() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ padding: 3, backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
        <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1a237e' }}>
            AI-Powered Cyber Threat Intelligence Platform
          </Typography>
          <Typography variant="body1" paragraph>
            If you can see this message, the basic React and Material-UI setup is working correctly.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This is a diagnostic version to test the basic functionality.
          </Typography>
        </Paper>
        
        <Paper elevation={2} sx={{ padding: 2 }}>
          <Typography variant="h6" gutterBottom>
            System Status
          </Typography>
          <Typography variant="body2" color="success.main">
            ✅ React is working
          </Typography>
          <Typography variant="body2" color="success.main">
            ✅ Material-UI is working
          </Typography>
          <Typography variant="body2" color="success.main">
            ✅ Basic components are rendering
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}

export default AppSimple;
