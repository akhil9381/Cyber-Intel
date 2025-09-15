// src/components/Dashboard.js
import React, { useState, useEffect } from 'react';
import ThreatSummary from './ThreatSummary';
import ThreatsTable from './ThreatsTable';
import ThreatTrendChart from './ThreatTrendChart';
import ThreatMap from './ThreatMap';
import AIPrioritization from './AIPrioritization';
import RealTimeAlerts from './RealTimeAlerts';
import { Box, Typography, Paper, Tabs, Tab, Chip, Grid } from '@mui/material';

// Enhanced mock data with AI-powered insights
const mockThreatData = [
    { 
        id: 'CVE-2024-3400', 
        severity: 'Critical', 
        score: 10.0, 
        type: 'Vulnerability', 
        actor: 'UNC5537', 
        date: '2024-09-14',
        aiRelevance: 95,
        aiInsights: 'Active exploitation detected in wild, affects critical infrastructure',
        source: 'NVD, Dark Web Forums',
        mitigation: 'Apply patch immediately, monitor for exploitation attempts',
        tags: ['RCE', 'Critical Infrastructure', 'Active Exploitation']
    },
    { 
        id: 'Phishing Campaign - Q4 2024', 
        severity: 'High', 
        score: 8.5, 
        type: 'Campaign', 
        actor: 'PhishyGroup', 
        date: '2024-09-13',
        aiRelevance: 87,
        aiInsights: 'Targeting financial sector with sophisticated social engineering',
        source: 'Email Security, Threat Intel Feeds',
        mitigation: 'Update email filters, conduct security awareness training',
        tags: ['Social Engineering', 'Financial Sector', 'Credential Theft']
    },
    { 
        id: 'ZLoader Malware v3.2', 
        severity: 'High', 
        score: 8.2, 
        type: 'Malware', 
        actor: 'HiveMind', 
        date: '2024-09-13',
        aiRelevance: 82,
        aiInsights: 'New variant with enhanced evasion techniques',
        source: 'Malware Analysis, Sandbox Reports',
        mitigation: 'Update endpoint protection, monitor for IOCs',
        tags: ['Banking Trojan', 'Evasion Techniques', 'Financial Crime']
    },
    { 
        id: 'CVE-2025-21907', 
        severity: 'Medium', 
        score: 6.5, 
        type: 'Vulnerability', 
        actor: 'N/A', 
        date: '2024-09-12',
        aiRelevance: 65,
        aiInsights: 'Limited exploitation potential, affects legacy systems',
        source: 'NVD, Security Researchers',
        mitigation: 'Plan patch deployment, assess exposure',
        tags: ['Legacy Systems', 'Limited Impact', 'Information Disclosure']
    },
    { 
        id: 'Data Leak - Healthcare Sector', 
        severity: 'High', 
        score: 7.8, 
        type: 'Brand Risk', 
        actor: 'DarkWebSeller', 
        date: '2024-09-11',
        aiRelevance: 78,
        aiInsights: 'Patient data exposed on dark web, potential regulatory impact',
        source: 'Dark Web Monitoring, Data Breach Reports',
        mitigation: 'Assess data exposure, notify affected parties',
        tags: ['Data Breach', 'Healthcare', 'Regulatory Risk']
    },
    {
        id: 'APT29 Campaign - Diplomatic',
        severity: 'Critical',
        score: 9.2,
        type: 'APT Campaign',
        actor: 'APT29 (Cozy Bear)',
        date: '2024-09-15',
        aiRelevance: 92,
        aiInsights: 'Targeting diplomatic communications, state-sponsored activity',
        source: 'Government Intel, Security Vendors',
        mitigation: 'Implement advanced threat hunting, isolate affected systems',
        tags: ['State-Sponsored', 'Diplomatic', 'Advanced Persistent Threat']
    }
];

const mockTrendData = [
    { date: 'Sep 09', Critical: 2, High: 10, Medium: 15, Low: 8 },
    { date: 'Sep 10', Critical: 3, High: 12, Medium: 18, Low: 6 },
    { date: 'Sep 11', Critical: 1, High: 8, Medium: 12, Low: 10 },
    { date: 'Sep 12', Critical: 4, High: 15, Medium: 20, Low: 7 },
    { date: 'Sep 13', Critical: 5, High: 11, Medium: 16, Low: 9 },
    { date: 'Sep 14', Critical: 2, High: 13, Medium: 14, Low: 11 },
    { date: 'Sep 15', Critical: 6, High: 18, Medium: 22, Low: 5 },
];

const mockRealTimeAlerts = [
    { id: 1, type: 'Critical', message: 'New CVE-2024-3400 exploitation detected in your network', timestamp: '2 minutes ago', source: 'EDR' },
    { id: 2, type: 'High', message: 'Suspicious phishing campaign targeting your domain detected', timestamp: '15 minutes ago', source: 'Email Security' },
    { id: 3, type: 'Medium', message: 'Unusual data exfiltration pattern detected', timestamp: '1 hour ago', source: 'Network Monitoring' }
];


function Dashboard() {
    const [activeTab, setActiveTab] = useState(0);
    const [lastUpdate, setLastUpdate] = useState(new Date());

    // Ensure data is properly initialized
    const safeThreatData = mockThreatData || [];
    const safeTrendData = mockTrendData || [];
    const safeAlerts = mockRealTimeAlerts || [];

    // Simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            setLastUpdate(new Date());
        }, 30000); // Update every 30 seconds

        return () => clearInterval(interval);
    }, []);

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    return (
        <Box sx={{ 
            padding: 3, 
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)',
            position: 'relative',
            '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'radial-gradient(circle at 20% 80%, rgba(0, 230, 118, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 64, 129, 0.1) 0%, transparent 50%)',
                pointerEvents: 'none'
            }
        }}>
            {/* Header with AI branding */}
            <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: 4,
                position: 'relative',
                zIndex: 1
            }}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ 
                        fontWeight: 800, 
                        background: 'linear-gradient(135deg, #00e676 0%, #66ffa6 100%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontSize: '2.5rem',
                        letterSpacing: '-0.02em'
                    }}>
                        CyberIntel Dashboard
                    </Typography>
                    <Typography variant="subtitle1" sx={{ 
                        color: '#b0b0b0',
                        fontSize: '1.1rem',
                        fontWeight: 500
                    }}>
                        Real-time threat monitoring • AI-driven prioritization • Actionable intelligence
                    </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                    <Chip 
                        label={`Last Updated: ${lastUpdate.toLocaleTimeString()}`} 
                        sx={{ 
                            marginBottom: 1,
                            background: 'linear-gradient(135deg, #00e676 0%, #00b248 100%)',
                            color: '#000',
                            fontWeight: 700,
                            border: 'none',
                            animation: 'glow 3s ease-in-out infinite'
                        }}
                    />
                    <Typography variant="caption" display="block" sx={{ 
                        color: '#00e676',
                        fontWeight: 600,
                        fontSize: '0.9rem'
                    }}>
                        Monitoring 1M+ sources • AI Analysis Active
                    </Typography>
                </Box>
            </Box>

            {/* Real-time alerts */}
            <RealTimeAlerts alerts={safeAlerts} />

            {/* AI Prioritization Summary */}
            <AIPrioritization threats={safeThreatData} />

            {/* Top summary cards */}
            <ThreatSummary 
                criticalCount={safeThreatData.filter(t => t.severity === 'Critical').length}
                highCount={safeThreatData.filter(t => t.severity === 'High').length}
                totalThreats={safeThreatData.length}
                aiProcessed={safeThreatData.length > 0 ? safeThreatData.reduce((sum, t) => sum + t.aiRelevance, 0) / safeThreatData.length : 0}
            />

            {/* Tabbed interface for different views */}
            <Paper elevation={0} sx={{ 
                marginTop: 4,
                background: 'rgba(26, 26, 26, 0.8)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(0, 230, 118, 0.1)',
                borderRadius: 3,
                position: 'relative',
                zIndex: 1
            }}>
                <Tabs value={activeTab} onChange={handleTabChange} sx={{ 
                    borderBottom: '1px solid rgba(0, 230, 118, 0.1)',
                    '& .MuiTab-root': {
                        color: '#b0b0b0',
                        fontWeight: 600,
                        textTransform: 'none',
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
                }}>
                    <Tab label="Threat Intelligence" />
                    <Tab label="Geographic Analysis" />
                    <Tab label="AI Insights" />
                    <Tab label="Pattern Analysis" />
                </Tabs>

                {/* Tab content */}
                {activeTab === 0 && (
                    <Box sx={{ padding: 3 }}>
                        <Grid container spacing={3}>
                            <Grid item xs={12} lg={8}>
                                <Typography variant="h6" gutterBottom>AI-Prioritized Threats</Typography>
                                <ThreatsTable threats={safeThreatData} />
                            </Grid>
                            <Grid item xs={12} lg={4}>
                                <Typography variant="h6" gutterBottom>7-Day Threat Trend</Typography>
                                <ThreatTrendChart data={safeTrendData} />
                            </Grid>
                        </Grid>
                    </Box>
                )}

                {activeTab === 1 && (
                    <Box sx={{ padding: 3 }}>
                        <Typography variant="h6" gutterBottom>Global Threat Landscape</Typography>
                        <ThreatMap threats={safeThreatData} />
                    </Box>
                )}

                {activeTab === 2 && (
                    <Box sx={{ padding: 3 }}>
                        <Typography variant="h6" gutterBottom>AI-Generated Insights</Typography>
                        <Grid container spacing={2}>
                            {safeThreatData.slice(0, 3).map((threat) => (
                                <Grid item xs={12} md={4} key={threat.id}>
                                    <Paper sx={{ padding: 2, height: '100%' }}>
                                        <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
                                            {threat.id}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" gutterBottom>
                                            AI Relevance: {threat.aiRelevance}%
                                        </Typography>
                                        <Typography variant="body2" sx={{ marginBottom: 1 }}>
                                            {threat.aiInsights}
                                        </Typography>
                                        <Typography variant="caption" color="primary">
                                            Source: {threat.source}
                                        </Typography>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                )}

                {activeTab === 3 && (
                    <Box sx={{ padding: 3 }}>
                        <Typography variant="h6" gutterBottom>Threat Pattern Analysis</Typography>
                        <Grid container spacing={3}>
                            <Grid item xs={12} md={6}>
                                <Paper sx={{ padding: 2 }}>
                                    <Typography variant="subtitle1" gutterBottom>Threat Actor Patterns</Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                        {['UNC5537', 'APT29', 'PhishyGroup', 'HiveMind'].map((actor) => (
                                            <Chip key={actor} label={actor} variant="outlined" />
                                        ))}
                                    </Box>
                                </Paper>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Paper sx={{ padding: 2 }}>
                                    <Typography variant="subtitle1" gutterBottom>Campaign Indicators</Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                        {['Social Engineering', 'RCE', 'Data Exfiltration', 'State-Sponsored'].map((indicator) => (
                                            <Chip key={indicator} label={indicator} color="secondary" size="small" />
                                        ))}
                                    </Box>
                                </Paper>
                            </Grid>
                        </Grid>
                    </Box>
                )}
            </Paper>
        </Box>
    );
}

export default Dashboard;