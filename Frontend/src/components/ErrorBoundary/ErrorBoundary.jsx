import React, { Component } from 'react';
import { Box, Typography, Button } from '@mui/material';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
          bgcolor="#f8f9fa"
          p={3}
          textAlign="center"
        >
          <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#c5221f', mb: 2 }}>
            Something went wrong.
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 4, maxWidth: '500px' }}>
            We encountered an unexpected error. Please try resetting the application state or contact support if the issue persists.
          </Typography>
          <Button variant="contained" color="primary" onClick={this.handleReset}>
            Return to Homepage
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
