// src/components/ThreatSummary.js
import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { Security, TrendingUp, Psychology, Assessment } from '@mui/icons-material';

function ThreatSummary({ criticalCount, highCount, totalThreats, aiProcessed }) {
    return (
        <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ 
                    background: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)', 
                    color: 'white',
                    '&:hover': { transform: 'translateY(-4px)', transition: 'all 0.3s ease' }
                }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 1 }}>
                            <Security />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{criticalCount}</Typography>
                        </Box>
                        <Typography variant="body2">Critical Threats</Typography>
                        <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
                            Immediate action required
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ 
                    background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)', 
                    color: 'white',
                    '&:hover': { transform: 'translateY(-4px)', transition: 'all 0.3s ease' }
                }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 1 }}>
                            <TrendingUp />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{highCount}</Typography>
                        </Box>
                        <Typography variant="body2">High Priority</Typography>
                        <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
                            Monitor closely
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ 
                    background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)', 
                    color: 'white',
                    '&:hover': { transform: 'translateY(-4px)', transition: 'all 0.3s ease' }
                }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 1 }}>
                            <Assessment />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{totalThreats}</Typography>
                        </Box>
                        <Typography variant="body2">Total Threats</Typography>
                        <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
                            All severity levels
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ 
                    background: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)', 
                    color: 'white',
                    '&:hover': { transform: 'translateY(-4px)', transition: 'all 0.3s ease' }
                }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 1 }}>
                            <Psychology />
                            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{Math.round(aiProcessed)}%</Typography>
                        </Box>
                        <Typography variant="body2">AI Processed</Typography>
                        <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
                            Relevance accuracy
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}

export default ThreatSummary;