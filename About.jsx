import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';

const About = () => {
  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ padding: 4, mt: 6, borderRadius: 3 }}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h4" component="h1" gutterBottom>
            About Us
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Learn more about our mission and team
          </Typography>
        </Box>
        <Typography variant="body1" paragraph>
          Welcome to our e-commerce platform! We are passionate about providing high-quality musical instruments and accessories at affordable prices. Our team is committed to offering exceptional customer service and a seamless shopping experience.
        </Typography>
        <Typography variant="body1" paragraph>
          Our journey began with a simple idea: to make music accessible to everyone. Whether you're a beginner or a seasoned musician, we have something for you.
        </Typography>
        <Typography variant="body1" paragraph>
          Thank you for choosing us. Let’s make music together!
        </Typography>
      </Paper>
    </Container>
  );
};

export default About;
