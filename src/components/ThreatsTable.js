// src/components/ThreatsTable.js
import React, { useState } from 'react';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Paper, 
    Chip, 
    Box, 
    Typography, 
    IconButton, 
    Collapse,
    TableSortLabel,
    Tooltip,
    Grid
} from '@mui/material';
import { ExpandMore, ExpandLess, Psychology, Security } from '@mui/icons-material';

// Function to determine chip color based on severity
const getSeverityColor = (severity) => {
    switch (severity) {
        case 'Critical': return 'error';
        case 'High': return 'warning';
        case 'Medium': return 'info';
        default: return 'default';
    }
};

// Function to get AI relevance color
const getAIRelevanceColor = (relevance) => {
    if (relevance >= 90) return '#4caf50';
    if (relevance >= 75) return '#ff9800';
    return '#f44336';
};

function ThreatsTable({ threats = [] }) {
    const [expandedRows, setExpandedRows] = useState({});
    const [sortField, setSortField] = useState('aiRelevance');
    const [sortDirection, setSortDirection] = useState('desc');

    // Safety check for threats data
    if (!threats || threats.length === 0) {
        return (
            <TableContainer component={Paper} variant="outlined">
                <Typography variant="body1" sx={{ padding: 3, textAlign: 'center' }}>
                    No threat data available
                </Typography>
            </TableContainer>
        );
    }

    const handleExpandRow = (threatId) => {
        setExpandedRows(prev => ({
            ...prev,
            [threatId]: !prev[threatId]
        }));
    };

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('desc');
        }
    };

    const sortedThreats = [...threats].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        
        if (sortDirection === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });

    return (
        <TableContainer component={Paper} variant="outlined">
            <Table sx={{ minWidth: 800 }} aria-label="threats table">
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>
                            <TableSortLabel
                                active={sortField === 'id'}
                                direction={sortField === 'id' ? sortDirection : 'asc'}
                                onClick={() => handleSort('id')}
                            >
                                Identifier
                            </TableSortLabel>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>
                            <TableSortLabel
                                active={sortField === 'severity'}
                                direction={sortField === 'severity' ? sortDirection : 'asc'}
                                onClick={() => handleSort('severity')}
                            >
                                Severity
                            </TableSortLabel>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>
                            <TableSortLabel
                                active={sortField === 'score'}
                                direction={sortField === 'score' ? sortDirection : 'asc'}
                                onClick={() => handleSort('score')}
                            >
                                Risk Score
                            </TableSortLabel>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>
                            <TableSortLabel
                                active={sortField === 'aiRelevance'}
                                direction={sortField === 'aiRelevance' ? sortDirection : 'asc'}
                                onClick={() => handleSort('aiRelevance')}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <Psychology fontSize="small" />
                                    AI Relevance
                                </Box>
                            </TableSortLabel>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Actor</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {sortedThreats.map((threat) => (
                        <React.Fragment key={threat.id}>
                            <TableRow hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell>
                                    <IconButton 
                                        size="small" 
                                        onClick={() => handleExpandRow(threat.id)}
                                        sx={{ color: 'primary' }}
                                    >
                                        {expandedRows[threat.id] ? <ExpandLess /> : <ExpandMore />}
                                    </IconButton>
                                </TableCell>
                                <TableCell component="th" scope="row">
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        {threat.id}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Chip 
                                        label={threat.severity} 
                                        color={getSeverityColor(threat.severity)} 
                                        size="small" 
                                    />
                                </TableCell>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Typography variant="body2">{threat.score}</Typography>
                                        <Box 
                                            sx={{ 
                                                width: 20, 
                                                height: 4, 
                                                backgroundColor: getAIRelevanceColor(threat.score * 10),
                                                borderRadius: 2 
                                            }} 
                                        />
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                        <Typography 
                                            variant="body2" 
                                            sx={{ 
                                                color: getAIRelevanceColor(threat.aiRelevance),
                                                fontWeight: 'bold' 
                                            }}
                                        >
                                            {threat.aiRelevance}%
                                        </Typography>
                                        <Tooltip title="AI-calculated relevance score">
                                            <Psychology fontSize="small" color="primary" />
                                        </Tooltip>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Chip 
                                        label={threat.type} 
                                        variant="outlined" 
                                        size="small" 
                                    />
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">{threat.actor}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">{threat.date}</Typography>
                                </TableCell>
                            </TableRow>
                            
                            {/* Expanded row with AI insights */}
                            <TableRow>
                                <TableCell colSpan={8} sx={{ padding: 0, border: 0 }}>
                                    <Collapse in={expandedRows[threat.id]} timeout="auto" unmountOnExit>
                                        <Box sx={{ padding: 2, backgroundColor: '#f9f9f9' }}>
                                            <Grid container spacing={2}>
                                                <Grid item xs={12} md={6}>
                                                    <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                        <Psychology fontSize="small" color="primary" />
                                                        AI Insights
                                                    </Typography>
                                                    <Typography variant="body2" sx={{ marginBottom: 2 }}>
                                                        {threat.aiInsights}
                                                    </Typography>
                                                    
                                                    <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                        <Security fontSize="small" color="primary" />
                                                        Recommended Mitigation
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        {threat.mitigation}
                                                    </Typography>
                                                </Grid>
                                                
                                                <Grid item xs={12} md={6}>
                                                    <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                                                        Intelligence Sources
                                                    </Typography>
                                                    <Typography variant="body2" sx={{ marginBottom: 2 }}>
                                                        {threat.source}
                                                    </Typography>
                                                    
                                                    <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                                                        Threat Tags
                                                    </Typography>
                                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                                        {threat.tags?.map((tag, index) => (
                                                            <Chip 
                                                                key={index}
                                                                label={tag} 
                                                                size="small" 
                                                                variant="outlined"
                                                                color="secondary"
                                                            />
                                                        ))}
                                                    </Box>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </Collapse>
                                </TableCell>
                            </TableRow>
                        </React.Fragment>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

export default ThreatsTable;