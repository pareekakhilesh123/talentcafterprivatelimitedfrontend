import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

import api from "../../services/api";

const AddService = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    sub_title: "",
    short_description: "",
    content: "",
    status: "active",
  });

  const [imageSmall, setImageSmall] = useState(null);
  const [imageLarge, setImageLarge] = useState(null);

  const [previewSmall, setPreviewSmall] = useState(null);
  const [previewLarge, setPreviewLarge] = useState(null);

  const [loading, setLoading] = useState(false);

  /* INPUT CHANGE */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* SMALL IMAGE */
  const handleSmallImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageSmall(file);
    setPreviewSmall(URL.createObjectURL(file));
  };

  /* LARGE IMAGE */
  const handleLargeImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageLarge(file);
    setPreviewLarge(URL.createObjectURL(file));
  };

  /* SUBMIT */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageSmall || !imageLarge) {
      alert("Both images are required");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    data.append("image_small", imageSmall);
    data.append("image_large", imageLarge);

    try {
      setLoading(true);
      await api.post("/services", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Service created successfully");
      navigate("/admin/services");
    } catch (err) {
      alert("❌ Failed to create service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" color="white" mb={2}>
        Add Service
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ background: "#fff", p: 3, borderRadius: 2 }}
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

          {/* ✅ CKEDITOR ADDED */}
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

          {/* SMALL IMAGE */}
          <Button variant="outlined" component="label">
            Upload Small Image (320×120)
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleSmallImage}
            />
          </Button>

          {previewSmall && (
            <Box>
              <Typography variant="caption">Small Image Preview</Typography>
              <Box
                component="img"
                src={previewSmall}
                sx={{
                  mt: 1,
                  width: 320,
                  height: 120,
                  objectFit: "cover",
                  border: "1px solid #ddd",
                }}
              />
            </Box>
          )}

          {/* LARGE IMAGE */}
          <Button variant="outlined" component="label">
            Upload Large Image (1290×200)
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleLargeImage}
            />
          </Button>

          {previewLarge && (
            <Box>
              <Typography variant="caption">Large Image Preview</Typography>
              <Box
                component="img"
                src={previewLarge}
                sx={{
                  mt: 1,
                  maxWidth: 600,
                  height: 200,
                  objectFit: "cover",
                  border: "1px solid #ddd",
                }}
              />
            </Box>
          )}

          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? "Saving..." : "Create Service"}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default AddService;
