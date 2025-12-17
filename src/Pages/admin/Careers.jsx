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
  IconButton,
  Chip,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const Careers = () => {
  const [careers, setCareers] = useState([]);
  const navigate = useNavigate();

  const fetchCareers = async () => {
    const res = await api.get("/careers");
    setCareers(res.data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this career?")) return;
    await api.delete(`/careers/${id}`);
    fetchCareers();
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h4" color="white">
          Careers
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/admin/careers/add")}
        >
          Add Career
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Date</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {careers.map((career) => (
              <TableRow key={career.id}>
                <TableCell>
                  {career.banner_image && (
                    <img
                      src={`http://localhost:5000${career.banner_image}`}
                      width="70"
                      alt="banner"
                    />
                  )}
                </TableCell>

                <TableCell>{career.title}</TableCell>

                <TableCell>
                  <Chip
                    label={career.status}
                    color={
                      career.status === "active"
                        ? "success"
                        : "warning"
                    }
                  />
                </TableCell>

                <TableCell>
                  {new Date(career.created_at).toLocaleDateString()}
                </TableCell>

                <TableCell align="right">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      navigate(`/admin/careers/edit/${career.id}`)
                    }
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() => handleDelete(career.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {careers.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No careers found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Careers;
