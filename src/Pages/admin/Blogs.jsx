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
  CircularProgress,
  Button,
  TextField,
  TablePagination,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔍 Search + Pagination state
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const navigate = useNavigate();

  const fetchBlogs = async () => {
    try {
      const res = await api.get("/blogs");
      setBlogs(res.data);
    } catch (err) {
      alert("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog?")) return;
    try {
      await api.delete(`/blogs/${id}`);
      fetchBlogs();
    } catch (err) {
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // 🔍 Filter logic
  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title?.toLowerCase().includes(search.toLowerCase()) ||
      blog.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography variant="h4" color="white">
          Blogs
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/admin/blogs/add")}
        >
          Add Blog
        </Button>
      </Box>

      {/* 🔍 SEARCH */}
      <TextField
        placeholder="Search by title or category..."
        size="small"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
        sx={{
          mb: 2,
          background: "white",
          borderRadius: 1,
          width: "300px",
        }}
      />

      {loading ? (
        <CircularProgress />
      ) : (
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Image</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredBlogs
                  .slice(
                    page * rowsPerPage,
                    page * rowsPerPage + rowsPerPage
                  )
                  .map((blog) => (
                    <TableRow key={blog.id}>
                      <TableCell>
                        {blog.featured_image && (
                          <img
                            src={`http://localhost:5000${blog.featured_image}`}
                            alt={blog.title}
                            width="60"
                          />
                        )}
                      </TableCell>

                      <TableCell>{blog.title}</TableCell>
                      <TableCell>{blog.category}</TableCell>

                      <TableCell>
                        <Chip
                          label={blog.status}
                          color={
                            blog.status === "published"
                              ? "success"
                              : "warning"
                          }
                        />
                      </TableCell>

                      <TableCell>
                        {new Date(blog.created_at).toLocaleDateString()}
                      </TableCell>

                      <TableCell align="right">
                        <IconButton
                          color="primary"
                          onClick={() =>
                            navigate(`/admin/blogs/edit/${blog.id}`)
                          }
                        >
                          <EditIcon />
                        </IconButton>

                        <IconButton
                          color="error"
                          onClick={() => handleDelete(blog.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}

                {filteredBlogs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      No blogs found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* 📄 PAGINATION */}
          <TablePagination
            component="div"
            count={filteredBlogs.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Paper>
      )}
    </Box>
  );
}

export default Blogs;
