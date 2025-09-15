// src/components/ThreatSimulator.js
import React, { useState } from 'react';
import { 
    Typography, 
    Box, 
    Button, 
    Grid, 
    Card, 
    CardContent, 
    Chip, 
    Alert,
    LinearProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    List,
    ListItem,
    ListItemText,
    ListItemIcon
} from '@mui/material';
import { 
    PlayArrow, 
    Security, 
    Warning, 
    CheckCircle,
    Timeline,
    Assessment
} from '@mui/icons-material';

function ThreatSimulator() {
    const [isSimulating, setIsSimulating] = useState(false);
    const [simulationProgress, setSimulationProgress] = useState(0);
    const [simulationResults, setSimulationResults] = useState(null);
    const [selectedScenario, setSelectedScenario] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    const threatScenarios = [
        {
            id: 'phishing',
            title: 'Phishing Campaign Simulation',
            description: 'Simulate a sophisticated phishing attack targeting your organization',
            difficulty: 'Medium',
            duration: '15 minutes',
            steps: [
                'Email reconnaissance and target identification',
                'Crafting convincing phishing emails',
                'Deploying malicious payloads',
                'Credential harvesting simulation',
                'Lateral movement assessment'
            ],
            expectedOutcomes: [
                'Identify vulnerable email accounts',
                'Test email security filters',
                'Assess user awareness levels',
                'Evaluate incident response procedures'
            ]
        },
        {
            id: 'ransomware',
            title: 'Ransomware Attack Simulation',
            description: 'Simulate a ransomware attack to test your backup and recovery procedures',
            difficulty: 'High',
            duration: '30 minutes',
            steps: [
                'Initial access through vulnerable services',
                'Privilege escalation',
                'Network reconnaissance',
                'Data encryption simulation',
                'Recovery process testing'
            ],
            expectedOutcomes: [
                'Test backup integrity',
                'Evaluate recovery time objectives',
                'Assess business continuity plans',
                'Identify security gaps'
            ]
        },
        {
            id: 'insider',
            title: 'Insider Threat Simulation',
            description: 'Simulate an insider threat scenario to test monitoring capabilities',
            difficulty: 'High',
            duration: '45 minutes',
            steps: [
                'Privileged account access simulation',
                'Data exfiltration attempts',
                'Unauthorized system modifications',
                'Behavioral pattern analysis',
                'Response procedure validation'
            ],
            expectedOutcomes: [
                'Test user activity monitoring',
                'Evaluate data loss prevention',
                'Assess access controls',
                'Validate incident response'
            ]
        }
    ];

    const startSimulation = (scenario) => {
        setSelectedScenario(scenario);
        setIsSimulating(true);
        setSimulationProgress(0);
        setOpenDialog(true);

        // Simulate progress
        const interval = setInterval(() => {
            setSimulationProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsSimulating(false);
                    setSimulationResults({
                        scenario: scenario.title,
                        status: 'Completed',
                        findings: [
                            'Security controls effectively detected 85% of attack vectors',
                            'Email filters blocked 92% of phishing attempts',
                            'User awareness training showed 78% improvement',
                            'Incident response time: 12 minutes average',
                            'Recovery procedures validated successfully'
                        ],
                        recommendations: [
                            'Implement additional email security controls',
                            'Enhance user training on social engineering',
                            'Update incident response playbooks',
                            'Deploy advanced threat detection tools'
                        ]
                    });
                    return 100;
                }
                return prev + 10;
            });
        }, 1000);
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Low': return 'success';
            case 'Medium': return 'warning';
            case 'High': return 'error';
            default: return 'default';
        }
    };

    return (
        <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Timeline color="primary" />
                AI-Powered Threat Simulation Lab
            </Typography>
            
            <Typography variant="body1" sx={{ marginBottom: 3, color: 'text.secondary' }}>
                Test your security posture with realistic threat simulations powered by AI. 
                These simulations help identify vulnerabilities and improve your incident response capabilities.
            </Typography>

            <Grid container spacing={3}>
                {threatScenarios.map((scenario) => (
                    <Grid item xs={12} md={4} key={scenario.id}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" gutterBottom>
                                    {scenario.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {scenario.description}
                                </Typography>
                                
                                <Box sx={{ display: 'flex', gap: 1, marginBottom: 2 }}>
                                    <Chip 
                                        label={scenario.difficulty} 
                                        color={getDifficultyColor(scenario.difficulty)}
                                        size="small"
                                    />
                                    <Chip 
                                        label={scenario.duration} 
                                        variant="outlined"
                                        size="small"
                                    />
                                </Box>

                                <Typography variant="subtitle2" gutterBottom>
                                    Simulation Steps:
                                </Typography>
                                <List dense>
                                    {scenario.steps.slice(0, 3).map((step, index) => (
                                        <ListItem key={index} sx={{ padding: 0 }}>
                                            <ListItemIcon sx={{ minWidth: 20 }}>
                                                <Typography variant="caption" color="primary">
                                                    {index + 1}.
                                                </Typography>
                                            </ListItemIcon>
                                            <ListItemText 
                                                primary={step}
                                                primaryTypographyProps={{ variant: 'caption' }}
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </CardContent>
                            
                            <Box sx={{ padding: 2, paddingTop: 0 }}>
                                <Button 
                                    variant="contained" 
                                    fullWidth
                                    startIcon={<PlayArrow />}
                                    onClick={() => startSimulation(scenario)}
                                    disabled={isSimulating}
                                >
                                    Start Simulation
                                </Button>
                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Simulation Dialog */}
            <Dialog open={openDialog} onClose={() => !isSimulating && setOpenDialog(false)} maxWidth="md" fullWidth>
                <DialogTitle>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Security color="primary" />
                        {selectedScenario?.title} - In Progress
                    </Box>
                </DialogTitle>
                <DialogContent>
                    {isSimulating && (
                        <Box sx={{ marginBottom: 3 }}>
                            <Typography variant="body2" gutterBottom>
                                Simulation Progress: {simulationProgress}%
                            </Typography>
                            <LinearProgress variant="determinate" value={simulationProgress} />
                        </Box>
                    )}

                    {selectedScenario && (
                        <Box>
                            <Typography variant="h6" gutterBottom>
                                Simulation Steps
                            </Typography>
                            <List>
                                {selectedScenario.steps.map((step, index) => (
                                    <ListItem key={index}>
                                        <ListItemIcon>
                                            {simulationProgress > (index * 20) ? (
                                                <CheckCircle color="success" />
                                            ) : (
                                                <Assessment color="disabled" />
                                            )}
                                        </ListItemIcon>
                                        <ListItemText primary={step} />
                                    </ListItem>
                                ))}
                            </List>
                        </Box>
                    )}

                    {simulationResults && (
                        <Box sx={{ marginTop: 3 }}>
                            <Alert severity="success" sx={{ marginBottom: 2 }}>
                                <Typography variant="subtitle2">
                                    Simulation Completed Successfully!
                                </Typography>
                            </Alert>

                            <Typography variant="h6" gutterBottom>
                                Key Findings
                            </Typography>
                            <List>
                                {simulationResults.findings.map((finding, index) => (
                                    <ListItem key={index}>
                                        <ListItemIcon>
                                            <CheckCircle color="success" />
                                        </ListItemIcon>
                                        <ListItemText primary={finding} />
                                    </ListItem>
                                ))}
                            </List>

                            <Typography variant="h6" gutterBottom sx={{ marginTop: 2 }}>
                                Recommendations
                            </Typography>
                            <List>
                                {simulationResults.recommendations.map((recommendation, index) => (
                                    <ListItem key={index}>
                                        <ListItemIcon>
                                            <Warning color="warning" />
                                        </ListItemIcon>
                                        <ListItemText primary={recommendation} />
                                    </ListItem>
                                ))}
                            </List>
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>
                        {isSimulating ? 'Close' : 'Done'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default ThreatSimulator;
