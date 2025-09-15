// src/components/RealTimeAlerts.js
import React from 'react';
import { Alert, AlertTitle, Box, Typography, Chip } from '@mui/material';
import { Warning, Error, Info } from '@mui/icons-material';

const getAlertIcon = (type) => {
    switch (type) {
        case 'Critical': return <Error />;
        case 'High': return <Warning />;
        default: return <Info />;
    }
};

const getAlertColor = (type) => {
    switch (type) {
        case 'Critical': return 'error';
        case 'High': return 'warning';
        default: return 'info';
    }
};

function RealTimeAlerts({ alerts = [] }) {
    if (!alerts || alerts.length === 0) return null;

    return (
        <Box sx={{ marginBottom: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Warning color="warning" />
                Real-Time Threat Alerts
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {alerts.map((alert) => (
                    <Alert 
                        key={alert.id}
                        severity={getAlertColor(alert.type)}
                        icon={getAlertIcon(alert.type)}
                        sx={{ 
                            '& .MuiAlert-message': { 
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }
                        }}
                    >
                        <Box>
                            <AlertTitle>{alert.message}</AlertTitle>
                            <Typography variant="caption" display="block">
                                Source: {alert.source}
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip 
                                label={alert.timestamp} 
                                size="small" 
                                variant="outlined"
                                sx={{ 
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    color: 'inherit'
                                }}
                            />
                        </Box>
                    </Alert>
                ))}
            </Box>
        </Box>
    );
}

export default RealTimeAlerts;
