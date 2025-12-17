import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  Stack,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

import api from "../../services/api";

const EditCareer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    short_description: "",
    description: "",
    status: "active",
    banner_image: "",
  });

  const [newImage, setNewImage] = useState(null);
  const [loading, setLoading] = useState(true);

  /* FETCH CAREER */
  useEffect(() => {
    const fetchCareer = async () => {
      try {
        const res = await api.get(`/careers/${id}`);
        setForm(res.data);
      } catch (error) {
        alert("Career load nahi ho paya");
      } finally {
        setLoading(false);
      }
    };

    fetchCareer();
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* UPDATE CAREER */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (newImage) {
      data.append("banner_image", newImage);
    }

    try {
      await api.put(`/careers/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Career updated successfully");
      navigate("/admin/careers");
    } catch (error) {
      console.error(error);
      alert("❌ Career update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <Box>
      <Typography variant="h4" color="white" mb={2}>
        Edit Career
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

          {/* OLD IMAGE PREVIEW */}
          {form.banner_image && !newImage && (
            <img
              src={`http://localhost:5000${form.banner_image}`}
              alt="Banner"
              style={{ width: 250, borderRadius: 8 }}
            />
          )}

          {/* NEW IMAGE PREVIEW */}
          {newImage && (
            <img
              src={URL.createObjectURL(newImage)}
              alt="New Banner"
              style={{ width: 250, borderRadius: 8 }}
            />
          )}

          {/* IMAGE REPLACE */}
          <Button variant="outlined" component="label">
            Replace Banner Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setNewImage(e.target.files[0])}
            />
          </Button>

          {/* SUBMIT */}
          <Button type="submit" variant="contained">
            Update Career
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default EditCareer;
