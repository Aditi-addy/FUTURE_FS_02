import React, { useState } from 'react';
import { TextField, Button, Paper, Typography } from '@mui/material';
import { loginUser } from '../service/api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password });
      setMessage("✅ " + res);

      if (res === "Login Success!") {
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (err) {
      setMessage("❌ " + err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Paper elevation={3} className="p-8 w-full max-w-md">
        <Typography variant="h5" className="text-center mb-6">Login</Typography>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <TextField
            label="Email"
            type="email"
            fullWidth
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: '#6b21a8',
              color: 'white',
              '&:hover': { backgroundColor: '#581c87' }
            }}
            fullWidth
          >
            Login
          </Button>
        </form>
        <Typography className="mt-4 text-center text-green-600">{message}</Typography>
      </Paper>
    </div>
  );
};

export default Login;
