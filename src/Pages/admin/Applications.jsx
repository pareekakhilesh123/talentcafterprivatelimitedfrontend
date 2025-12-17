import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";
import api from "../../services/applicationApi";

const Applications = () => {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    const res = await api.get("/job-applications");
    setApps(res.data);
  };

  const handleStatusChange = async (id, status) => {
    await api.put(`/job-applications/${id}/status`, { status });
    fetchApplications();
  };

  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Job Applications
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Position</TableCell>
              <TableCell>Resume</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {apps.map((app) => (
              <TableRow key={app.id}>
                <TableCell>{app.name}</TableCell>
                <TableCell>{app.email}</TableCell>
                <TableCell>{app.career_title}</TableCell>

                <TableCell>
                  {app.resume && (
                    <a
                      href={`http://localhost:5000${app.resume}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Resume
                    </a>
                  )}
                </TableCell>

                <TableCell>
                  <Select
                    size="small"
                    value={app.status}
                    onChange={(e) =>
                      handleStatusChange(app.id, e.target.value)
                    }
                  >
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="reviewed">Reviewed</MenuItem>
                    <MenuItem value="rejected">Rejected</MenuItem>
                  </Select>
                </TableCell>

                <TableCell>
                  {new Date(app.created_at).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Applications;
