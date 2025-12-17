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

const AddCareer = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    short_description: "",
    description: "",
    status: "active",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (image) data.append("banner_image", image);

    try {
      await api.post("/careers", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Career added successfully");
      navigate("/admin/careers");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to add career");
    }
  };

  return (
    <Box>
      <Typography variant="h4" color="white" mb={2}>
        Add Career
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ background: "#ffffff", p: 3, borderRadius: 2 }}
      >
        <Stack spacing={2}>
          {/* Job Title */}
          <TextField
            label="Job Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />

          {/* Short Description */}
          <TextField
            label="Short Description"
            name="short_description"
            multiline
            rows={2}
            value={form.short_description}
            onChange={handleChange}
          />

          {/* ✅ CKEDITOR */}
          <Typography variant="subtitle2">
            Full Job Description
          </Typography>

          <CKEditor
            editor={ClassicEditor}
            data={form.description}
            onChange={(event, editor) => {
              const data = editor.getData();
              setForm({ ...form, description: data });
            }}
          />

          {/* Status */}
          <TextField
            select
            label="Status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>

          {/* Banner Image */}
          <Button variant="outlined" component="label">
            Upload Banner Image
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
              alt="Banner Preview"
              style={{ width: "100%", maxWidth: 400, borderRadius: 8 }}
            />
          )}

          {/* Submit */}
          <Button type="submit" variant="contained">
            Save Career
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default AddCareer;
