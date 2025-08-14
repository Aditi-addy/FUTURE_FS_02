import React, { useState } from 'react';
import { TextField, Button, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../service/api';

const Register = () => {
  const [username, setUsername] = useState(""); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser({ username, email, password, role }); 

      const successMessage = typeof res === 'string' ? res : JSON.stringify(res);
      setMessage(successMessage);

      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : err?.message || "Registration failed";
      setMessage(errorMessage);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Paper elevation={3} className="p-8 w-full max-w-md">
        <Typography variant="h5" className="text-center mb-6">Register</Typography>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <TextField
            label="Username"
            fullWidth
            required
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <TextField
            label="Email"
            type="email"
            fullWidth
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" sx={{ backgroundColor: '#6b21a8', color: 'white', '&:hover': { backgroundColor: '#581c87' } }} fullWidth>
            Register
          </Button>
        </form>

        {message && (
          <Typography
            className="mt-4 text-center"
            color={message.includes("Success") ? "primary" : "error"}
          >
            {message}
          </Typography>
        )}
      </Paper>
    </div>
  );
};

export default Register;
