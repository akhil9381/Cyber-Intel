// src/components/AIPrioritization.js
import React from 'react';
import { Paper, Typography, Box, LinearProgress, Chip, Grid } from '@mui/material';
import { Psychology, Security } from '@mui/icons-material';

function AIPrioritization({ threats = [] }) {
    // Safety check for threats data
    if (!threats || threats.length === 0) {
        return (
            <Paper elevation={2} sx={{ padding: 3, marginBottom: 3, textAlign: 'center' }}>
                <Typography variant="body1">No threat data available for AI analysis</Typography>
            </Paper>
        );
    }

    const criticalThreats = threats.filter(t => t.severity === 'Critical');
    const highThreats = threats.filter(t => t.severity === 'High');
    const avgRelevance = threats.reduce((sum, t) => sum + t.aiRelevance, 0) / threats.length;

    return (
        <Paper elevation={2} sx={{ padding: 3, marginBottom: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, marginBottom: 2 }}>
                <Psychology sx={{ fontSize: 32 }} />
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                        AI Threat Prioritization Engine
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Advanced machine learning algorithms analyzing threat relevance and impact
                    </Typography>
                </Box>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
                            {criticalThreats.length}
                        </Typography>
                        <Typography variant="body1" sx={{ marginBottom: 2 }}>
                            Critical Threats Identified
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
                            {criticalThreats.slice(0, 3).map((threat) => (
                                <Chip 
                                    key={threat.id} 
                                    label={threat.id} 
                                    size="small" 
                                    sx={{ 
                                        backgroundColor: 'rgba(255,255,255,0.2)',
                                        color: 'white',
                                        fontSize: '0.7rem'
                                    }} 
                                />
                            ))}
                        </Box>
                    </Box>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
                            {Math.round(avgRelevance)}%
                        </Typography>
                        <Typography variant="body1" sx={{ marginBottom: 2 }}>
                            Average AI Relevance Score
                        </Typography>
                        <LinearProgress 
                            variant="determinate" 
                            value={avgRelevance} 
                            sx={{ 
                                height: 8, 
                                borderRadius: 4,
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                '& .MuiLinearProgress-bar': {
                                    backgroundColor: '#4caf50'
                                }
                            }} 
                        />
                    </Box>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
                            {threats.length}
                        </Typography>
                        <Typography variant="body1" sx={{ marginBottom: 2 }}>
                            Total Threats Analyzed
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                            <Chip 
                                icon={<Security />}
                                label={`${highThreats.length} High Priority`} 
                                size="small" 
                                sx={{ 
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    color: 'white'
                                }} 
                            />
                        </Box>
                    </Box>
                </Grid>
            </Grid>

            <Box sx={{ marginTop: 2, padding: 2, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                <Typography variant="body2" sx={{ textAlign: 'center', fontStyle: 'italic' }}>
                    AI algorithms continuously monitor 1M+ sources, filtering noise and identifying actionable threats 
                    with {Math.round(avgRelevance)}% accuracy based on organizational context and threat landscape analysis.
                </Typography>
            </Box>
        </Paper>
    );
}

export default AIPrioritization;
