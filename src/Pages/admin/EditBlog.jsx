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

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category: "",
    short_description: "",
    content: "",
    tags: "",
    status: "draft",
    featured_image: "",
  });

  const [newImage, setNewImage] = useState(null);

  /* FETCH BLOG DATA */
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blogs/${id}`);
        setFormData(res.data);
      } catch (error) {
        alert("Blog load nahi ho paya");
      }
    };

    fetchBlog();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* UPDATE BLOG */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    if (newImage) {
      data.append("featured_image", newImage);
    }

    try {
      await api.put(`/blogs/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Blog updated successfully");
      navigate("/admin/blogs");
    } catch (error) {
      console.error(error);
      alert("❌ Blog update failed");
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom color="white">
        Edit Blog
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
          {/* Title */}
          <TextField
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            fullWidth
          />

          {/* Slug */}
          <TextField
            label="Slug"
            name="slug"
            value={formData.slug}
            fullWidth
            InputProps={{ readOnly: true }}
          />

          {/* Category */}
          <TextField
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            fullWidth
          />

          {/* Short Description */}
          <TextField
            label="Short Description"
            name="short_description"
            value={formData.short_description}
            onChange={handleChange}
            multiline
            rows={2}
            fullWidth
          />

          {/* Content */}
          <Typography variant="subtitle2">Content</Typography>

          <CKEditor
            editor={ClassicEditor}
            data={formData.content}
            onChange={(event, editor) => {
              const data = editor.getData();
              setFormData({ ...formData, content: data });
            }}
          />

          {/* Tags */}
          <TextField
            label="Tags (comma separated)"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            fullWidth
          />

          {/* Status */}
          <TextField
            select
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="published">Published</MenuItem>
          </TextField>

          {/* Old Image Preview */}
          {formData.featured_image && !newImage && (
            <img
              src={`http://localhost:5000${formData.featured_image}`}
              alt="Blog"
              style={{ width: 160, borderRadius: 8 }}
            />
          )}

          {/* New Image Preview */}
          {newImage && (
            <img
              src={URL.createObjectURL(newImage)}
              alt="New Preview"
              style={{ width: 160, borderRadius: 8 }}
            />
          )}

          {/* Replace Image */}
          <Button variant="outlined" component="label">
            Replace Featured Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setNewImage(e.target.files[0])}
            />
          </Button>

          {/* Submit */}
          <Button type="submit" variant="contained" color="primary">
            Update Blog
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default EditBlog;
