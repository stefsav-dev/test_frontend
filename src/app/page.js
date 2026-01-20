"use client";

import { useState } from "react";
import {
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Typography,
  Box,
  Container,
  Paper,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  PersonOutline,
  LockOutlined,
} from "@mui/icons-material";
import "./globals.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  }

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data : ", formData);
  }

  return (
    <div className="min-h-screen flex">
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-white">
        <Container maxWidth="sm">
          <Paper
            elevation={0}
            className="p-8 rounded-2xl shadow-lg border border-gray-100"
          >
          </Paper>
            <div className="flex flex-col items-center mb-10">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-lg">
                <span className="text-white text-2xl font-bold">A</span>
              </div>
              <Typography
                variant="h4"
                className="font-bold text-gray-800 mb-2"
                sx={{ fontWeight: 700 }}
              >
                Selamat Datang
              </Typography>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Typography
                  variant="caption"
                  className="text-gray-600 font-medium mb-2 block"
                >
                  Username
                </Typography>
                <TextField
                  fullWidth
                  name="username"
                  placeholder="Masukkan Username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutline className="text-gray-400"/>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      backgroundColor: "#f8fafc",
                      "&:hover fieldset": {
                        borderColor: "#3b82f6",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#3b82f6",
                        borderWidth: "2px",
                      },
                    },
                  }}
                />
              </div>

              <div>
                <Typography
                  variant="caption"
                  className="text-gray-600 font-medium mb-2 block"
                >
                  Password
                </Typography>
                <TextField
                  fullWidth
                  name="password"
                  type={showPassword? "text" : "password"}
                  placeholder="Masukkan Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined className="text-gray-400"/>
                      </InputAdornment>
                    ),
                    endAdornment : (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleClickShowPassword}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? (
                            <VisibilityOff className="text-gray-400"/>
                          ) : (
                            <Visibility className="text-gray-400"/>
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      backgroundColor: "#f8fafc",
                      "&:hover fieldset": {
                        borderColor: "#3b82f6",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#3b82f6",
                        borderWidth: "2px",
                      },
                    },
                  }}
                />
              </div>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  className="py-3 rounded-xl font-semibold tetx-base normal-case"
                  sx={{
                  background: "linear-gradient(to right, #3b82f6, #6366f1)",
                  "&:hover": {
                    background: "linear-gradient(to right, #2563eb, #4f46e5)",
                  },
                }}
                >
                  Login
                </Button>
                  
            </form>
        </Container>
      </div>
    </div>
  )
}