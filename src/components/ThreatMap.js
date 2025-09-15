// src/components/ThreatMap.js
import React from 'react';
import { Box, Typography, Paper, Chip, Grid } from '@mui/material';
import { Public, LocationOn } from '@mui/icons-material';

// Mock geographic threat data
const mockGeographicData = [
    { country: 'United States', threats: 45, severity: 'High', actors: ['UNC5537', 'APT29'] },
    { country: 'China', threats: 32, severity: 'Critical', actors: ['APT1', 'APT41'] },
    { country: 'Russia', threats: 28, severity: 'High', actors: ['APT29', 'APT28'] },
    { country: 'North Korea', threats: 15, severity: 'Critical', actors: ['Lazarus', 'APT38'] },
    { country: 'Iran', threats: 12, severity: 'Medium', actors: ['APT33', 'APT34'] },
    { country: 'Germany', threats: 8, severity: 'Medium', actors: ['FIN7'] },
    { country: 'United Kingdom', threats: 6, severity: 'Low', actors: ['APT29'] },
];

function ThreatMap({ threats = [] }) {
    // Safety check for threats data
    if (!threats || threats.length === 0) {
        return (
            <Box sx={{ padding: 3, textAlign: 'center' }}>
                <Typography variant="body1">No threat data available for geographic analysis</Typography>
            </Box>
        );
    }
    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'Critical': return '#d32f2f';
            case 'High': return '#ff9800';
            case 'Medium': return '#2196f3';
            default: return '#4caf50';
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 3 }}>
                <Public color="primary" />
                <Typography variant="h6">Global Threat Distribution</Typography>
            </Box>

            <Grid container spacing={2}>
                {mockGeographicData.map((location, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Paper 
                            elevation={2} 
                            sx={{ 
                                padding: 2, 
                                height: '100%',
                                borderLeft: `4px solid ${getSeverityColor(location.severity)}`,
                                '&:hover': {
                                    elevation: 4,
                                    transform: 'translateY(-2px)',
                                    transition: 'all 0.2s ease-in-out'
                                }
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 1 }}>
                                <LocationOn color="primary" />
                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                    {location.country}
                                </Typography>
                            </Box>
                            
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 1 }}>
                                <Typography variant="h6" color="primary">
                                    {location.threats}
                                </Typography>
                                <Chip 
                                    label={location.severity} 
                                    size="small"
                                    sx={{ 
                                        backgroundColor: getSeverityColor(location.severity),
                                        color: 'white',
                                        fontWeight: 'bold'
                                    }}
                                />
                            </Box>
                            
                            <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                Active Threat Actors:
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {location.actors.map((actor, actorIndex) => (
                                    <Chip 
                                        key={actorIndex}
                                        label={actor} 
                                        size="small" 
                                        variant="outlined"
                                        sx={{ fontSize: '0.7rem' }}
                                    />
                                ))}
                            </Box>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            <Paper elevation={1} sx={{ padding: 2, marginTop: 3, backgroundColor: '#f5f5f5' }}>
                <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Threat Intelligence Sources by Region:
                </Typography>
                <Grid container spacing={1}>
                    <Grid item xs={6} sm={3}>
                        <Typography variant="caption" display="block">• Dark Web Forums</Typography>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                        <Typography variant="caption" display="block">• Government Intel</Typography>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                        <Typography variant="caption" display="block">• Security Vendors</Typography>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                        <Typography variant="caption" display="block">• Open Source Intel</Typography>
                    </Grid>
                </Grid>
            </Paper>
        </Box>
    );
}

export default ThreatMap;
