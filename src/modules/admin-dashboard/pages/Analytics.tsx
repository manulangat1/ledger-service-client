import React, { useEffect, useState } from "react";
import { fetchAnalytics, addUser } from "../_redux";
import { Box, Card, Grid, Typography, TextField, Button } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import handleAlert from "../../../common/Alerts/handleAlert";

function Analytics() {
  const [data, setData] = useState({
    totalUsers: 0,
    sumActiveWallets: 0,
    totalWithdrawals: 0,
    totalTransferDebits: 0,
  });

  const loadAnalytics = async () => {
    try {
      const res = await fetchAnalytics();
      if (res.status === 200) {
        setData(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const cardSx = {
    p: "24px",
    borderRadius: "16px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    textAlign: "center",
  };

  const numberSx = {
    fontWeight: 700,
    fontSize: "32px",
    mt: "12px",
    color: "#1976d2",
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      firstName: "",
      lastName: "",
      username: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Required"),
      firstName: Yup.string().required("Required"),
      lastName: Yup.string().required("Required"),
      username: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await addUser(values);
        if (res.status === 201) {
          console.log(res.data.data);
          resetForm();
          loadAnalytics();
          handleAlert({ message: res.data.message, iconType: "success" });
        }
      } catch (error) {
        console.log(error);
        handleAlert({
          message: error?.response?.data?.message,
          iconType: "error",
        });
      }
    },
  });

  return (
    <Box sx={{ p: "40px", backgroundColor: "#f5f6fa", minHeight: "100vh" }}>
      <Typography
        variant="h4"
        sx={{ mb: "30px", fontWeight: 700, color: "#333" }}
      >
        Analytics Dashboard
      </Typography>

      <Grid container spacing={3} mb={5}>
        <Grid xs={12} sm={6} md={3}>
          <Card sx={cardSx}>
            <Typography variant="h6">Total Users</Typography>
            <Typography sx={numberSx}>{data.totalUsers}</Typography>
          </Card>
        </Grid>
        <Grid xs={12} sm={6} md={3}>
          <Card sx={cardSx}>
            <Typography variant="h6">Active Wallet Balance</Typography>
            <Typography sx={numberSx}>{data.sumActiveWallets}</Typography>
          </Card>
        </Grid>
        <Grid xs={12} sm={6} md={3}>
          <Card sx={cardSx}>
            <Typography variant="h6">Total Withdrawals</Typography>
            <Typography sx={numberSx}>{data.totalWithdrawals}</Typography>
          </Card>
        </Grid>
        <Grid xs={12} sm={6} md={3}>
          <Card sx={cardSx}>
            <Typography variant="h6">Transfer Debits</Typography>
            <Typography sx={numberSx}>{data.totalTransferDebits}</Typography>
          </Card>
        </Grid>
      </Grid>

      <Card
        sx={{
          p: 4,
          borderRadius: "16px",
          backgroundColor: "#fff",
          maxWidth: 600,
          mx: "auto",
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        }}
      >
        <Typography
          variant="h5"
          sx={{ mb: 3, color: "#1976d2", fontWeight: 700 }}
        >
          Add New User
        </Typography>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                variant="outlined"
                {...formik.getFieldProps("email")}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                variant="outlined"
                {...formik.getFieldProps("firstName")}
                error={
                  formik.touched.firstName && Boolean(formik.errors.firstName)
                }
                helperText={formik.touched.firstName && formik.errors.firstName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                variant="outlined"
                {...formik.getFieldProps("lastName")}
                error={
                  formik.touched.lastName && Boolean(formik.errors.lastName)
                }
                helperText={formik.touched.lastName && formik.errors.lastName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Username"
                variant="outlined"
                {...formik.getFieldProps("username")}
                error={
                  formik.touched.username && Boolean(formik.errors.username)
                }
                helperText={formik.touched.username && formik.errors.username}
              />
            </Grid>
            <Grid item xs={12} textAlign="right">
              <Button
                type="submit"
                variant="contained"
                sx={{ backgroundColor: "#1976d2" }}
              >
                Add User
              </Button>
            </Grid>
          </Grid>
        </form>
      </Card>
    </Box>
  );
}

export default Analytics;
