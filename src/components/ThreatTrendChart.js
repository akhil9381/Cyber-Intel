// src/components/ThreatTrendChart.js - Simplified version
import React from 'react';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend, 
    ResponsiveContainer
} from 'recharts';
import { Box, Typography } from '@mui/material';

function ThreatTrendChart({ data = [] }) {
    // Safety check for data
    if (!data || data.length === 0) {
        return (
            <Box sx={{ padding: 3, textAlign: 'center' }}>
                <Typography variant="body1">No trend data available</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: 12 }}
                        stroke="#666"
                    />
                    <YAxis 
                        tick={{ fontSize: 12 }}
                        stroke="#666"
                    />
                    <Tooltip />
                    <Legend />
                    <Line 
                        type="monotone" 
                        dataKey="Critical" 
                        stroke="#d32f2f" 
                        strokeWidth={3} 
                        activeDot={{ r: 6 }}
                        dot={{ r: 4 }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="High" 
                        stroke="#ff9800" 
                        strokeWidth={2}
                        dot={{ r: 3 }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="Medium" 
                        stroke="#2196f3" 
                        strokeWidth={2}
                        dot={{ r: 3 }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="Low" 
                        stroke="#4caf50" 
                        strokeWidth={2}
                        dot={{ r: 3 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </Box>
    );
}

export default ThreatTrendChart;