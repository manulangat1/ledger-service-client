import React, { useEffect, useState } from "react";
import {
  Button,
  TextField,
  Paper,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { login } from "./_redux/authCrud";
import { useNavigate } from "react-router";

const initialValues = {
  email: "",
  password: "",
};

function Login() {
  useEffect(() => {
    localStorage.clear();
  }, []);

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .email("Wrong email format")
      .min(3, "Minimum 3 symbols")
      .max(50, "Maximum 50 symbols")
      .required("Email is required"),
    password: Yup.string()
      .min(3, "Minimum 3 symbols")
      .max(30, "Maximum 30 symbols")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema: LoginSchema,
    onSubmit: async (values, { setStatus, setSubmitting }) => {
      setLoading(true);
      try {
        const res = await login(values.email, values.password);
        if (res.status === 200) {
          localStorage.setItem("ledger-client", res.data.accessToken);
          navigate("/");
        }
      } catch (error: any) {
        setStatus(
          error.response?.data?.message || "Unable to login. Try again"
        );
        setSubmitting(false);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e8f0fe 0%, #d0e1ff 100%)",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          maxWidth: 400,
          width: "100%",
          borderRadius: 3,
          backgroundColor: "#ffffff",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Ni Save
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Enter your username and password
          </Typography>
        </Box>

        {/* Status Error */}
        {formik.status && (
          <Box
            sx={{
              mb: 3,
              p: 2,
              backgroundColor: "#fdecea",
              color: "#b71c1c",
              borderRadius: 1,
              textAlign: "center",
              fontWeight: 500,
            }}
          >
            {formik.status}
          </Box>
        )}

        {/* Form */}
        <form onSubmit={formik.handleSubmit}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            type="email"
            {...formik.getFieldProps("email")}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
            sx={{ mb: 3 }}
          />

          <TextField
            label="Password"
            variant="outlined"
            fullWidth
            type="password"
            {...formik.getFieldProps("password")}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            sx={{ mb: 4 }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={formik.isSubmitting || loading}
            sx={{
              py: 1.5,
              fontWeight: 600,
              backgroundColor: "#1976d2",
              "&:hover": { backgroundColor: "#1565c0" },
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

export default Login;
