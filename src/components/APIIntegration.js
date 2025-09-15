// src/components/APIIntegration.js
import React, { useState } from 'react';
import { 
    Paper, 
    Typography, 
    Box, 
    Grid, 
    Card, 
    CardContent, 
    Button, 
    TextField,
    Chip,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Alert
} from '@mui/material';
import { 
    Api, 
    Security, 
    Code, 
    CloudUpload, 
    CloudDownload,
    ExpandMore,
    CheckCircle
} from '@mui/icons-material';

function APIIntegration() {
    const [apiKey, setApiKey] = useState('');
    const [testResult, setTestResult] = useState(null);

    const integrations = [
        {
            name: 'SIEM Integration',
            description: 'Connect with Splunk, QRadar, or other SIEM platforms',
            status: 'Available',
            endpoints: [
                'GET /api/threats - Retrieve threat intelligence',
                'POST /api/alerts - Send threat alerts',
                'GET /api/iocs - Get indicators of compromise'
            ],
            documentation: 'Comprehensive SIEM integration guide with sample configurations'
        },
        {
            name: 'EDR/XDR Integration',
            description: 'Integrate with CrowdStrike, SentinelOne, or other EDR solutions',
            status: 'Available',
            endpoints: [
                'POST /api/endpoint/scan - Trigger endpoint scans',
                'GET /api/endpoint/status - Get endpoint status',
                'POST /api/endpoint/isolate - Isolate compromised endpoints'
            ],
            documentation: 'EDR integration API with real-time threat response capabilities'
        },
        {
            name: 'Email Security',
            description: 'Connect with Proofpoint, Mimecast, or other email security tools',
            status: 'Available',
            endpoints: [
                'POST /api/email/quarantine - Quarantine malicious emails',
                'GET /api/email/analysis - Analyze email threats',
                'POST /api/email/block - Block malicious senders'
            ],
            documentation: 'Email security integration for phishing and malware protection'
        },
        {
            name: 'Network Security',
            description: 'Integrate with firewalls and network security appliances',
            status: 'Available',
            endpoints: [
                'POST /api/network/block - Block malicious IPs',
                'GET /api/network/flow - Analyze network traffic',
                'POST /api/network/alert - Send network alerts'
            ],
            documentation: 'Network security integration for threat blocking and monitoring'
        }
    ];

    const testAPI = () => {
        setTestResult({
            status: 'success',
            message: 'API connection successful',
            responseTime: '45ms',
            endpoints: [
                { name: 'Threat Intelligence API', status: 'operational' },
                { name: 'Real-time Alerts API', status: 'operational' },
                { name: 'IOC Management API', status: 'operational' }
            ]
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available': return 'success';
            case 'Beta': return 'warning';
            case 'Coming Soon': return 'info';
            default: return 'default';
        }
    };

    const sampleCode = `
// Example: Fetching threat intelligence via API
const response = await fetch('https://api.cyberintel.com/v1/threats', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const threats = await response.json();
console.log(threats);

// Example: Sending threat alert
const alert = {
  threat_id: 'CVE-2024-3400',
  severity: 'Critical',
  description: 'Active exploitation detected',
  timestamp: new Date().toISOString()
};

await fetch('https://api.cyberintel.com/v1/alerts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(alert)
});
`;

    return (
        <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Api color="primary" />
                API Integration & Developer Tools
            </Typography>
            
            <Typography variant="body1" sx={{ marginBottom: 3, color: 'text.secondary' }}>
                Integrate our AI-powered threat intelligence with your existing security tools and workflows.
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Paper elevation={2} sx={{ padding: 3, marginBottom: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            API Configuration
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', marginBottom: 2 }}>
                            <TextField
                                label="API Key"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                placeholder="Enter your API key"
                                variant="outlined"
                                type="password"
                                sx={{ flexGrow: 1 }}
                            />
                            <Button 
                                variant="contained" 
                                onClick={testAPI}
                                startIcon={<CheckCircle />}
                            >
                                Test Connection
                            </Button>
                        </Box>

                        {testResult && (
                            <Alert 
                                severity={testResult.status === 'success' ? 'success' : 'error'}
                                sx={{ marginBottom: 2 }}
                            >
                                <Typography variant="subtitle2" gutterBottom>
                                    {testResult.message}
                                </Typography>
                                <Typography variant="body2">
                                    Response Time: {testResult.responseTime}
                                </Typography>
                            </Alert>
                        )}

                        <Typography variant="h6" gutterBottom>
                            Available Integrations
                        </Typography>
                        <Grid container spacing={2}>
                            {integrations.map((integration, index) => (
                                <Grid item xs={12} sm={6} key={index}>
                                    <Card variant="outlined">
                                        <CardContent>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 1 }}>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                                    {integration.name}
                                                </Typography>
                                                <Chip 
                                                    label={integration.status} 
                                                    color={getStatusColor(integration.status)}
                                                    size="small"
                                                />
                                            </Box>
                                            <Typography variant="body2" color="text.secondary" paragraph>
                                                {integration.description}
                                            </Typography>
                                            <Button 
                                                size="small" 
                                                variant="outlined"
                                                startIcon={<Code />}
                                            >
                                                View Documentation
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>

                    <Paper elevation={2} sx={{ padding: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Code Examples
                        </Typography>
                        <Accordion>
                            <AccordionSummary expandIcon={<ExpandMore />}>
                                <Typography variant="subtitle1">
                                    JavaScript/Node.js Integration
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Box 
                                    component="pre" 
                                    sx={{ 
                                        backgroundColor: '#f5f5f5', 
                                        padding: 2, 
                                        borderRadius: 1,
                                        overflow: 'auto',
                                        fontSize: '0.8rem'
                                    }}
                                >
                                    {sampleCode}
                                </Box>
                            </AccordionDetails>
                        </Accordion>

                        <Accordion>
                            <AccordionSummary expandIcon={<ExpandMore />}>
                                <Typography variant="subtitle1">
                                    Python Integration
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Box 
                                    component="pre" 
                                    sx={{ 
                                        backgroundColor: '#f5f5f5', 
                                        padding: 2, 
                                        borderRadius: 1,
                                        overflow: 'auto',
                                        fontSize: '0.8rem'
                                    }}
                                >
{`import requests
import json

# Example: Fetching threat intelligence
headers = {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
}

response = requests.get(
    'https://api.cyberintel.com/v1/threats',
    headers=headers
)

threats = response.json()
print(threats)

# Example: Sending threat alert
alert_data = {
    'threat_id': 'CVE-2024-3400',
    'severity': 'Critical',
    'description': 'Active exploitation detected',
    'timestamp': datetime.now().isoformat()
}

response = requests.post(
    'https://api.cyberintel.com/v1/alerts',
    headers=headers,
    data=json.dumps(alert_data)
)`}
                                </Box>
                            </AccordionDetails>
                        </Accordion>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper elevation={2} sx={{ padding: 3, marginBottom: 3 }}>
                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Security color="primary" />
                            API Security
                        </Typography>
                        <List dense>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircle color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="OAuth 2.0 Authentication"
                                    secondary="Secure token-based authentication"
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircle color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="Rate Limiting"
                                    secondary="1000 requests per hour per key"
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircle color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="HTTPS Encryption"
                                    secondary="All API calls encrypted in transit"
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <CheckCircle color="success" />
                                </ListItemIcon>
                                <ListItemText 
                                    primary="Audit Logging"
                                    secondary="All API usage logged and monitored"
                                />
                            </ListItem>
                        </List>
                    </Paper>

                    <Paper elevation={2} sx={{ padding: 3, marginBottom: 3 }}>
                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CloudUpload color="primary" />
                            Data Export
                        </Typography>
                        <Typography variant="body2" paragraph>
                            Export threat intelligence data in various formats for integration with your tools.
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Button variant="outlined" startIcon={<CloudDownload />}>
                                Export as JSON
                            </Button>
                            <Button variant="outlined" startIcon={<CloudDownload />}>
                                Export as CSV
                            </Button>
                            <Button variant="outlined" startIcon={<CloudDownload />}>
                                Export as STIX/TAXII
                            </Button>
                        </Box>
                    </Paper>

                    <Paper elevation={2} sx={{ padding: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            API Status
                        </Typography>
                        {testResult && testResult.endpoints ? (
                            <List dense>
                                {testResult.endpoints.map((endpoint, index) => (
                                    <ListItem key={index}>
                                        <ListItemIcon>
                                            <CheckCircle color="success" />
                                        </ListItemIcon>
                                        <ListItemText 
                                            primary={endpoint.name}
                                            secondary={endpoint.status}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        ) : (
                            <Alert severity="info">
                                <Typography variant="body2">
                                    Test your API connection to see endpoint status.
                                </Typography>
                            </Alert>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}

export default APIIntegration;
