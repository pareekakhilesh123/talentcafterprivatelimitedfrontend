import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  Stack,
} from "@mui/material";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

import api from "../../services/api";

const AddBlog = () => {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category: "",
    short_description: "",
    content: "",
    tags: "",
    status: "draft",
  });

  const [image, setImage] = useState(null);

  /* Auto slug generator */
  const handleTitleChange = (e) => {
    const title = e.target.value;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    setFormData({ ...formData, title, slug });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* Submit Blog */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    data.append("author", "Admin");
    if (image) data.append("featured_image", image);

    try {
      await api.post("/blogs", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Blog added successfully");

      setFormData({
        title: "",
        slug: "",
        category: "",
        short_description: "",
        content: "",
        tags: "",
        status: "draft",
      });
      setImage(null);
    } catch (error) {
      console.error(error);
      alert("❌ Error creating blog");
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom color="white">
        Add New Blog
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
            onChange={handleTitleChange}
            required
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

          {/* Image Upload */}
          <Button variant="outlined" component="label">
            Upload Featured Image (770 × 600)
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </Button>

          {/* Image Preview */}
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              style={{
                width: "180px",
                borderRadius: "8px",
                marginTop: "10px",
              }}
            />
          )}

          {/* Submit */}
          <Button type="submit" variant="contained" color="primary">
            Save Blog
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default AddBlog;
