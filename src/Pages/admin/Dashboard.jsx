import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Container,
} from "@mui/material";

import WorkIcon from "@mui/icons-material/Work";
import PeopleIcon from "@mui/icons-material/People";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import api from "../../services/applicationApi";

const StatCard = ({ title, value, icon, color }) => (
  <Card
    sx={{
      height: "100%",
      background: "linear-gradient(145deg, #020617, #020617)",
      borderRadius: 3,
      border: "1px solid #1e293b",
      boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
      maxWidth: 340,
      mx: "auto",
    }}
  >
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography sx={{ color: "#94a3b8", fontSize: 14 }}>
            {title}
          </Typography>
          <Typography
            sx={{
              color: "#f8fafc",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            {value}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: color,
            p: 1.6,
            borderRadius: "14px",
            color: "#fff",
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((res) => setStats(res.data));
  }, []);

  if (!stats) return null;

  return (
    <Container maxWidth="xl">
      <Typography
        variant="h4"
        mb={5}
        sx={{ fontWeight: 700, color: "#fff" }}
      >
        Dashboard Overview
      </Typography>

      <Grid container spacing={4} justifyContent="start">
        {/* ROW 1 */}
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Total Careers"
            value={stats.totalCareers}
            icon={<WorkIcon />}
           
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Active Careers"
            value={stats.activeCareers}
            icon={<WorkIcon />}
            
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Total Applications"
            value={stats.totalApplications}
            icon={<PeopleIcon />}
            
          />
        </Grid>

        {/* ROW 2 */}
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Pending Applications"
            value={stats.pendingApplications}
            icon={<PendingActionsIcon />}
            
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Reviewed Applications"
            value={stats.reviewedApplications}
            icon={<CheckCircleIcon />}
            
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Rejected Applications"
            value={stats.rejectedApplications}
            icon={<CancelIcon />}
           
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
