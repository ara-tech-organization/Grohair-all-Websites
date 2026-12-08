import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/1.png";

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: "transparent",
    "& fieldset": { borderColor: "white" },
    "&:hover fieldset": { borderColor: "white" },
    "&.Mui-focused fieldset": { borderColor: "white" },
  },
  "& .MuiInputLabel-root": {
    color: "white",
    "&.Mui-focused": { color: "white" },
  },
  "& .MuiInputBase-input": { color: "white" },
  "& svg": { color: "white" },
};

const BookAppointment = () => {
  const [date, setDate] = useState(dayjs());
  const [timeSlot, setTimeSlot] = useState("");
  const [treatment, setTreatment] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      alert("Please enter your first and last name.");
      return;
    }

    // ✅ Validate 10-digit numeric only
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(formData.mobile)) {
      alert("Invalid phone number. Please enter a 10-digit number only.");
      return;
    }

    if (!timeSlot) {
      alert("Please select a time slot.");
      return;
    }

    if (!treatment) {
      alert("Please select a treatment.");
      return;
    }

    const payload = {
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      email: formData.email,
      phone: formData.mobile,
      date: date.format("YYYY-MM-DD"),
      time: timeSlot,
      treatment,
      source: "Book Now Page",
    };

    try {
      const res = await fetch("https://adgrohairgloskincumbum.in/api/email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json().catch(() => null);

      if (res.ok && result?.success) {
        navigate("/thankyou");
      } else {
        console.error("Booking failed:", result);
        alert(result?.message || "Failed to book appointment. Please try again.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong. Please check your connection.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: { lg: "100vh", sm: "60vh" },
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 4,
        py: 5,
        width: { lg: "100%", sm: "92%", md: "95%" },
      }}
    >
      <Box
        sx={{
          width: { lg: "45%", xs: "60%", sm: "70%" },
          bgcolor: "rgba(0,0,0,0.75)",
          p: 6,
          borderRadius: 3,
          mt: { sm: 8, xs: 10, md: 2, lg: 10 },
        }}
        data-aos="fade-up"
      >
        <Typography
          fontSize={{ xs: "1.5rem" }}
          align="center"
          fontWeight="bold"
          color="#ffffff"
          mb={4}
          data-aos="zoom-in"
        >
          Book Your Appointment
        </Typography>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, lg: 6 }} data-aos="fade-up">
              <TextField
                fullWidth
                name="firstName"
                label="First Name"
                value={formData.firstName}
                onChange={handleChange}
                variant="outlined"
                sx={inputStyles}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 6 }} data-aos="fade-up">
              <TextField
                fullWidth
                name="lastName"
                label="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                variant="outlined"
                sx={inputStyles}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 6 }} data-aos="fade-up">
              <TextField
                fullWidth
                name="email"
                label="Your Email"
                value={formData.email}
                onChange={handleChange}
                variant="outlined"
                sx={inputStyles}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 6 }} data-aos="fade-up">
              <TextField
                fullWidth
                name="mobile"
                label="Your Phone Number"
                value={formData.mobile}
                onChange={handleChange}
                variant="outlined"
                sx={inputStyles}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 6 }} data-aos="fade-up">
              <DatePicker
                value={date}
                onChange={(newDate) => setDate(newDate)}
                disablePast
                slotProps={{
                  textField: {
                    fullWidth: true,
                    variant: "outlined",
                    required: true,
                    InputLabelProps: {
                      shrink: true,
                      sx: { color: "white", "&.Mui-focused": { color: "white" } },
                    },
                    InputProps: {
                      sx: {
                        color: "white",
                        "& input": { color: "white", caretColor: "white" },
                        "& .MuiSvgIcon-root": { color: "white" },
                      },
                    },
                    sx: {
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "transparent",
                        "& fieldset": { borderColor: "white" },
                        "&:hover fieldset": { borderColor: "white" },
                        "&.Mui-focused fieldset": { borderColor: "white" },
                      },
                    },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 6 }} data-aos="fade-up">
              <TextField
                select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                fullWidth
                variant="outlined"
                required
                sx={inputStyles}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" disabled>Select time slot</MenuItem>
                {[
                  "10.00 AM to 11:00 AM",
                  "11.00 AM to 12:00 PM",
                  "12.00 PM to 1:00 PM",
                  "1.00 PM to 2:00 PM",
                  "2.00 PM to 3:00 PM",
                  "3.00 PM to 4:00 PM",
                  "4.00 PM to 5:00 PM",
                  "5.00 PM to 6:00 PM",
                  "6.00 PM to 7:00 PM",
                  "7.00 PM to 8:00 PM",
                ].map((slot) => (
                  <MenuItem key={slot} value={slot}>{slot}</MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, lg: 12 }} data-aos="fade-up">
              <FormControl fullWidth sx={inputStyles}>
                <InputLabel shrink htmlFor="treatment-select">Select Treatment</InputLabel>
                <Select
                  id="treatment-select"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  label="Select Treatment"
                  displayEmpty
                  notched
                  required
                >
                  <MenuItem value="" disabled>Select Treatment</MenuItem>
                  <MenuItem disabled sx={{ fontWeight: "bold", opacity: 1 }}>— Skin Services —</MenuItem>
                  <MenuItem value="Skin Brightening Treatment">Skin Brightening Treatment</MenuItem>
                  <MenuItem value="Q-Switch Laser">Q-Switch Laser</MenuItem>
                  <MenuItem value="Hydra Facial">Hydra Facial</MenuItem>
                  <MenuItem value="Laser Hair Reduction">Laser Hair Reduction</MenuItem>
                  <MenuItem value="RF Anti Aging Facial">RF Anti Aging Facial</MenuItem>
                  <MenuItem value="Botox">Botox</MenuItem>
                  <MenuItem value="Microblading">Microblading</MenuItem>
                  <MenuItem value="Wart Removal">Wart Removal</MenuItem>
                  <MenuItem disabled sx={{ fontWeight: "bold", opacity: 1 }}>— Hair Services —</MenuItem>
                  <MenuItem value="Scalp MicroPigmentation">Scalp MicroPigmentation</MenuItem>
                  <MenuItem value="Eyebrow Transplantation">Eyebrow Transplantation</MenuItem>
                  <MenuItem value="Stem X 27">Stem X 27</MenuItem>
                  <MenuItem value="Meso Therapy">Meso Therapy</MenuItem>
                  <MenuItem value="Oxygen Laser Therapy">Oxygen Laser Therapy</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12 }} display="flex" justifyContent="center" data-aos="zoom-in-up" mt={2}>
              <Button
                onClick={handleSubmit}
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#f93949",
                  px: 5,
                  py: 1.5,
                  fontWeight: "bold",
                  fontSize: { lg: "16px", xs: "10px" },
                  borderRadius: "8px",
                  "&:hover": { bgcolor: "#d72b3b" },
                }}
              >
                Book Appointment
              </Button>

            </Grid>
          </Grid>
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default BookAppointment;
