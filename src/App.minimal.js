// src/App.minimal.js - Ultra minimal version
import React from 'react';
import { Box, Typography, Container } from '@mui/material';

function AppMinimal() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ padding: 3, backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1a237e' }}>
          AI-Powered Cyber Threat Intelligence Platform
        </Typography>
        <Typography variant="body1">
          Minimal test version - if you see this, React is working.
        </Typography>
      </Box>
    </Container>
  );
}

export default AppMinimal;