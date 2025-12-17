import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  Stack,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

import api from "../../services/api";

const EditService = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    sub_title: "",
    short_description: "",
    content: "",
    status: "active",
    image_small: "",
    image_large: "",
  });

  const [newSmallImage, setNewSmallImage] = useState(null);
  const [newLargeImage, setNewLargeImage] = useState(null);
  const [loading, setLoading] = useState(true);

  /* FETCH SERVICE */
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get(`/services/${id}`);
        setFormData(res.data);
      } catch (error) {
        alert("Service error");
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* UPDATE SERVICE */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    if (newSmallImage) data.append("image_small", newSmallImage);
    if (newLargeImage) data.append("image_large", newLargeImage);

    try {
      await api.put(`/services/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Service updated successfully");
      navigate("/admin/services");
    } catch (error) {
      console.error(error);
      alert("❌ Service update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <Box>
      <Typography variant="h4" color="white" mb={2}>
        Edit Service
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          background: "#ffffff",
          p: 3,
          borderRadius: 2,
        }}
      >
        <Stack spacing={2}>
          <TextField
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <TextField
            label="Sub Title"
            name="sub_title"
            value={formData.sub_title}
            onChange={handleChange}
          />

          <TextField
            label="Short Description"
            name="short_description"
            value={formData.short_description}
            onChange={handleChange}
            multiline
            rows={2}
          />

          {/* ✅ CKEDITOR */}
          <Typography variant="subtitle2">Service Content</Typography>

          <CKEditor
            editor={ClassicEditor}
            data={formData.content}
            onChange={(event, editor) => {
              const data = editor.getData();
              setFormData({ ...formData, content: data });
            }}
          />

          <TextField
            select
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>

          {/* OLD SMALL IMAGE */}
          {formData.image_small && !newSmallImage && (
            <img
              src={`http://localhost:5000${formData.image_small}`}
              alt="Small"
              style={{ width: 200, borderRadius: 6 }}
            />
          )}

          {/* NEW SMALL IMAGE PREVIEW */}
          {newSmallImage && (
            <img
              src={URL.createObjectURL(newSmallImage)}
              alt="New Small"
              style={{ width: 200, borderRadius: 6 }}
            />
          )}

          <Button variant="outlined" component="label">
            Replace Small Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setNewSmallImage(e.target.files[0])}
            />
          </Button>

          {/* OLD LARGE IMAGE */}
          {formData.image_large && !newLargeImage && (
            <img
              src={`http://localhost:5000${formData.image_large}`}
              alt="Large"
              style={{ width: 350, borderRadius: 6 }}
            />
          )}

          {/* NEW LARGE IMAGE PREVIEW */}
          {newLargeImage && (
            <img
              src={URL.createObjectURL(newLargeImage)}
              alt="New Large"
              style={{ width: 350, borderRadius: 6 }}
            />
          )}

          <Button variant="outlined" component="label">
            Replace Large Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setNewLargeImage(e.target.files[0])}
            />
          </Button>

          <Button type="submit" variant="contained">
            Update Service
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default EditService;
