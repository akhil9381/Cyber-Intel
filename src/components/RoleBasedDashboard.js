// src/components/RoleBasedDashboard.js
import React, { useState } from 'react';
import { 
    Paper, 
    Typography, 
    Box, 
    Tabs, 
    Tab, 
    Grid, 
    Card, 
    CardContent, 
    Chip,
    Avatar,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider
} from '@mui/material';
import { 
    Security, 
    Analytics, 
    Engineering, 
    SupervisorAccount,
    Dashboard as DashboardIcon,
    Assessment,
    Timeline
} from '@mui/icons-material';

function RoleBasedDashboard() {
    const [selectedRole, setSelectedRole] = useState('security-leadership');

    const roles = [
        {
            id: 'security-leadership',
            name: 'Security Leadership',
            icon: <SupervisorAccount />,
            color: '#1976d2',
            description: 'Executive view with strategic insights and high-level metrics',
            features: [
                'Executive threat summary',
                'Risk assessment reports',
                'Budget impact analysis',
                'Compliance status',
                'Strategic recommendations'
            ],
            metrics: {
                totalThreats: 156,
                criticalThreats: 8,
                riskScore: 7.2,
                complianceScore: 94,
                budgetImpact: '$2.3M'
            }
        },
        {
            id: 'threat-analyst',
            name: 'Threat Analyst',
            icon: <Analytics />,
            color: '#388e3c',
            description: 'Detailed threat analysis and intelligence gathering',
            features: [
                'Deep threat intelligence',
                'IOC analysis',
                'Threat actor profiling',
                'Campaign tracking',
                'Technical indicators'
            ],
            metrics: {
                totalThreats: 156,
                criticalThreats: 8,
                newIOCs: 47,
                activeCampaigns: 12,
                threatActors: 23
            }
        },
        {
            id: 'security-operations',
            name: 'Security Operations',
            icon: <Engineering />,
            color: '#f57c00',
            description: 'Operational view for incident response and monitoring',
            features: [
                'Real-time monitoring',
                'Incident response',
                'Security controls',
                'Vulnerability management',
                'Threat hunting'
            ],
            metrics: {
                totalThreats: 156,
                criticalThreats: 8,
                activeIncidents: 3,
                resolvedIncidents: 24,
                avgResponseTime: '12min'
            }
        }
    ];

    const handleRoleChange = (event, newValue) => {
        setSelectedRole(newValue);
    };

    const selectedRoleData = roles.find(role => role.id === selectedRole);

    const getRoleSpecificContent = (roleId) => {
        switch (roleId) {
            case 'security-leadership':
                return (
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Executive Summary
                                    </Typography>
                                    <Typography variant="body2" paragraph>
                                        Current threat landscape shows elevated risk levels with 8 critical threats requiring immediate attention. 
                                        The organization's security posture remains strong with 94% compliance score.
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                        <Chip label="Risk Level: Medium-High" color="warning" />
                                        <Chip label="Compliance: 94%" color="success" />
                                        <Chip label="Budget Impact: $2.3M" color="info" />
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Strategic Recommendations
                                    </Typography>
                                    <List dense>
                                        <ListItem>
                                            <ListItemText 
                                                primary="Invest in AI-powered threat detection"
                                                secondary="Expected ROI: 35% reduction in false positives"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText 
                                                primary="Enhance security awareness training"
                                                secondary="Target: 90% completion rate by Q2"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText 
                                                primary="Implement zero-trust architecture"
                                                secondary="Timeline: 6-month phased rollout"
                                            />
                                        </ListItem>
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                );

            case 'threat-analyst':
                return (
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={8}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Threat Intelligence Analysis
                                    </Typography>
                                    <Typography variant="body2" paragraph>
                                        Analysis of 47 new IOCs identified this week. Key findings include increased activity from 
                                        APT29 targeting diplomatic communications and new ransomware variants in the wild.
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', marginBottom: 2 }}>
                                        <Chip label="New IOCs: 47" color="primary" />
                                        <Chip label="Active Campaigns: 12" color="warning" />
                                        <Chip label="Threat Actors: 23" color="error" />
                                    </Box>
                                    <Typography variant="subtitle2" gutterBottom>
                                        Top Threat Actors This Week:
                                    </Typography>
                                    <List dense>
                                        <ListItem>
                                            <ListItemText 
                                                primary="APT29 (Cozy Bear)"
                                                secondary="State-sponsored, targeting diplomatic communications"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText 
                                                primary="Lazarus Group"
                                                secondary="Financial crime, cryptocurrency exchanges"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText 
                                                primary="UNC5537"
                                                secondary="Critical infrastructure targeting"
                                            />
                                        </ListItem>
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Analysis Tools
                                    </Typography>
                                    <List dense>
                                        <ListItem>
                                            <ListItemIcon>
                                                <Assessment />
                                            </ListItemIcon>
                                            <ListItemText primary="IOC Analysis" />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon>
                                                <Timeline />
                                            </ListItemIcon>
                                            <ListItemText primary="Campaign Tracking" />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon>
                                                <Security />
                                            </ListItemIcon>
                                            <ListItemText primary="Threat Actor Profiling" />
                                        </ListItem>
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                );

            case 'security-operations':
                return (
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Active Incidents
                                    </Typography>
                                    <Typography variant="body2" paragraph>
                                        3 active incidents requiring attention. Average response time is 12 minutes, 
                                        which is within our SLA targets.
                                    </Typography>
                                    <List dense>
                                        <ListItem>
                                            <ListItemText 
                                                primary="Incident #2024-001"
                                                secondary="Phishing campaign - Status: Investigating"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText 
                                                primary="Incident #2024-002"
                                                secondary="Suspicious network activity - Status: Contained"
                                            />
                                        </ListItem>
                                        <ListItem>
                                            <ListItemText 
                                                primary="Incident #2024-003"
                                                secondary="Malware detection - Status: Remediating"
                                            />
                                        </ListItem>
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Security Controls Status
                                    </Typography>
                                    <Typography variant="body2" paragraph>
                                        All critical security controls are operational. 2 controls require updates 
                                        scheduled for this weekend's maintenance window.
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                        <Chip label="EDR: Operational" color="success" />
                                        <Chip label="SIEM: Operational" color="success" />
                                        <Chip label="Firewall: Update Required" color="warning" />
                                        <Chip label="Email Security: Operational" color="success" />
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                );

            default:
                return null;
        }
    };

    return (
        <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <DashboardIcon color="primary" />
                Role-Based Intelligence Dashboard
            </Typography>
            
            <Typography variant="body1" sx={{ marginBottom: 3, color: 'text.secondary' }}>
                Tailored threat intelligence views for different organizational roles and responsibilities.
            </Typography>

            <Paper elevation={2} sx={{ marginBottom: 3 }}>
                <Tabs 
                    value={selectedRole} 
                    onChange={handleRoleChange}
                    variant="fullWidth"
                    sx={{ borderBottom: 1, borderColor: 'divider' }}
                >
                    {roles.map((role) => (
                        <Tab 
                            key={role.id}
                            value={role.id}
                            label={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Avatar sx={{ width: 24, height: 24, backgroundColor: role.color }}>
                                        {role.icon}
                                    </Avatar>
                                    {role.name}
                                </Box>
                            }
                        />
                    ))}
                </Tabs>
            </Paper>

            {selectedRoleData && (
                <Box>
                    <Paper elevation={2} sx={{ padding: 3, marginBottom: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, marginBottom: 2 }}>
                            <Avatar sx={{ width: 48, height: 48, backgroundColor: selectedRoleData.color }}>
                                {selectedRoleData.icon}
                            </Avatar>
                            <Box>
                                <Typography variant="h6">{selectedRoleData.name}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {selectedRoleData.description}
                                </Typography>
                            </Box>
                        </Box>

                        <Grid container spacing={2}>
                            {Object.entries(selectedRoleData.metrics).map(([key, value]) => (
                                <Grid item xs={6} sm={4} md={2} key={key}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h6" color="primary">
                                            {value}
                                        </Typography>
                                        <Typography variant="caption" display="block">
                                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>

                    <Paper elevation={2} sx={{ padding: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Role-Specific Features
                        </Typography>
                        <Grid container spacing={2}>
                            {selectedRoleData.features.map((feature, index) => (
                                <Grid item xs={12} sm={6} md={4} key={index}>
                                    <Chip 
                                        label={feature} 
                                        variant="outlined" 
                                        sx={{ margin: 0.5 }}
                                    />
                                </Grid>
                            ))}
                        </Grid>

                        <Divider sx={{ margin: '24px 0' }} />

                        {getRoleSpecificContent(selectedRole)}
                    </Paper>
                </Box>
            )}
        </Box>
    );
}

export default RoleBasedDashboard;
