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
  Chip,
  Button,
  CircularProgress,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import api from "../../services/api";

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      const res = await api.get("/contacts");
      setContacts(res.data);
    } catch (err) {
      alert("Failed to load contacts");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id) => {
    try {
      await api.put(`/contacts/${id}`, { status: "resolved" });
      fetchContacts();
    } catch (err) {
      alert("Status update failed");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <Box>
      <Typography variant="h4" color="white" mb={2}>
        Contact Enquiries
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Message</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {contacts.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.subject}</TableCell>
                  <TableCell>
                    {item.message?.slice(0, 50)}...
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={item.status}
                      color={
                        item.status === "pending"
                          ? "warning"
                          : "success"
                      }
                    />
                  </TableCell>

                  <TableCell>
                    {new Date(item.created_at).toLocaleDateString()}
                  </TableCell>

                  <TableCell align="right">
  {item.status === "pending" && (
    <Button
      size="small"
      variant="contained"
      startIcon={<CheckCircleIcon />}
      onClick={() => handleStatusChange(item.id)}
    >
     
    </Button>
  )}
</TableCell>
                </TableRow>
              ))}

              {contacts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No enquiries found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default Contacts;
