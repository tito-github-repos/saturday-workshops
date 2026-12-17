//src\app\components\formbooking.tsx
"use client";

import { useRef, useState, type ChangeEvent } from "react";
import * as yup from "yup";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Collapse,
  FormControlLabel,
  FormHelperText,
  Grid,
  Link as MuiLink,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";

import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";

import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import Groups2OutlinedIcon from "@mui/icons-material/Groups2Outlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";

import { COURSES } from "../../lib/courses";
import { getUpcomingSaturdays } from "../../lib/saturdays";

interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const benefits: Benefit[] = [
  {
    title: "Practical & Interactive Sessions",
    description: "Learn by doing and real-life examples.",
    icon: <EventAvailableOutlinedIcon fontSize="small" />,
    color: "var(--primary)",
  },
  {
    title: "Personal Attention",
    description: "Small batch size for better understanding.",
    icon: <Groups2OutlinedIcon fontSize="small" />,
    color: "#f59e0b",
  },
  {
    title: "Expert Guidance",
    description: "Learn from experienced trainers.",
    icon: <SchoolOutlinedIcon fontSize="small" />,
    color: "var(--secondary)",
  },
  {
    title: "Real World Applications",
    description: "Skills that help you in academics & beyond.",
    icon: <WorkspacePremiumOutlinedIcon fontSize="small" />,
    color: "#0284c7",
  },
];

// Built from the shared course list, so the form always matches the catalogue
const courseOptions = Object.entries(COURSES).map(([slug, course]) => ({
  value: slug,
  label: course.title,
}));

interface FormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  course: string;
  message: string;
  termsAccepted: boolean; // must be ticked before submitting
  website: string; // honeypot — must stay empty for real users
}

const initialFormState: FormState = {
  name: "",
  email: "",
  phone: "",
  date: "",
  course: "",
  message: "",
  termsAccepted: false,
  website: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const validationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .matches(/^[A-Za-z\s]+$/, "Name should only contain alphabets"),
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Enter a valid email address"),
  phone: yup
    .string()
    .trim()
    .required("Phone number is required")
    .matches(/^\d+$/, "Phone number should only contain numbers")
    .length(10, "Phone number must be exactly 10 digits"),
  date: yup
    .string()
    .trim()
    .required("Please select a date")
    .test("upcoming-saturday", "Please select an upcoming Saturday", (value) =>
      getUpcomingSaturdays().includes(value ?? ""),
    ),
  course: yup.string().trim().required("Please select a course"),
  message: yup.string().optional(),
  termsAccepted: yup
    .boolean()
    .oneOf([true], "Please accept the Terms & Conditions and Privacy Policy to continue"),
});

export default function FormBooking() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState<{
    open: boolean;
    severity: "success" | "error";
    message: string;
  }>({
    open: false,
    severity: "success",
    message: "",
  });

  // Turnstile token + ref — token is single-use, reset the widget after
  // every submit attempt (success or failure).
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState("");
  const turnstileRef = useRef<TurnstileInstance>(null);

  const handleChange =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      let value = event.target.value;

      if (field === "name") {
        value = value.replace(/[^A-Za-z\s]/g, "");
      } else if (field === "phone") {
        value = value.replace(/[^0-9]/g, "").slice(0, 10);
      }

      setFormData((prev) => ({ ...prev, [field]: value }));

      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = async () => {
    setAlert({ open: false, severity: "success", message: "" });
    setTurnstileError("");

    try {
      await validationSchema.validate(formData, { abortEarly: false });
      setErrors({});
    } catch (validationErr: unknown) {
      if (validationErr instanceof yup.ValidationError) {
        const fieldErrors: FormErrors = {};
        validationErr.inner.forEach((issue) => {
          if (issue.path && !fieldErrors[issue.path as keyof FormState]) {
            fieldErrors[issue.path as keyof FormState] = issue.message;
          }
        });
        setErrors(fieldErrors);
      }
      return;
    }

    if (!turnstileToken) {
      setTurnstileError("Please complete the verification check.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/student-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          turnstileToken,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setAlert({ open: true, severity: "error", message: result.message });
        turnstileRef.current?.reset();
        setTurnstileToken("");
        return;
      }

      setAlert({ open: true, severity: "success", message: result.message });
      setFormData(initialFormState);
      setErrors({});
    } catch (err) {
      console.error(err);
      setAlert({
        open: true,
        severity: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
      turnstileRef.current?.reset();
      setTurnstileToken("");
    }
  };

  return (
    <Box
      id="appointment"
      sx={{
        py: { xs: 3, md: 3 },
        px: { xs: 2, md: 6 },
        background: "var(--white)",
      }}
    >
      <Grid container spacing={2.5}>
        {/* LEFT CARD */}
        <Grid size={{ xs: 12, lg: 7.5 }}>
          <Collapse in={alert.open}>
            <Alert
              severity={alert.severity}
              sx={{ mb: 2 }}
              onClose={() => setAlert((prev) => ({ ...prev, open: false }))}
            >
              {alert.message}
            </Alert>
          </Collapse>

          <Card
            elevation={0}
            sx={{ borderRadius: 3, border: "1px solid #e7edf4", height: "100%" }}
          >
            <CardContent sx={{ p: { xs: 2, md: 3 } }}>
              <Stack direction="row" spacing={1} sx={{ mb: 2, alignItems: "center" }}>
                <EventAvailableOutlinedIcon sx={{ color: "var(--primary)", fontSize: 24 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#172554" }}>
                  Book Your Slot
                </Typography>
              </Stack>

              <Grid container spacing={1.5}>
                {/* Honeypot field — hidden from real users via CSS,
                    bots that auto-fill every input will populate it */}
                <Box
                  sx={{
                    position: "absolute",
                    left: "-9999px",
                    width: "1px",
                    height: "1px",
                    overflow: "hidden",
                  }}
                  aria-hidden="true"
                >
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </Box>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Your Name"
                    required
                    value={formData.name}
                    onChange={handleChange("name")}
                    error={!!errors.name}
                    helperText={errors.name}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <PersonOutlineIcon fontSize="small" sx={{ mr: 1, color: "#8a94a6" }} />
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Email Address"
                    required
                    value={formData.email}
                    onChange={handleChange("email")}
                    error={!!errors.email}
                    helperText={errors.email}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <EmailOutlinedIcon fontSize="small" sx={{ mr: 1, color: "#8a94a6" }} />
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="10-digit Phone Number"
                    required
                    value={formData.phone}
                    onChange={handleChange("phone")}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <PhoneOutlinedIcon fontSize="small" sx={{ mr: 1, color: "#8a94a6" }} />
                        ),
                      },
                      htmlInput: { inputMode: "numeric" },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Preferable Workshop Date"
                    // label="Workshop Date"
                    required
                    value={formData.date}
                    onChange={handleChange("date")}
                    error={!!errors.date}
                    helperText={errors.date}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <CalendarTodayOutlinedIcon fontSize="small" sx={{ mr: 1, color: "#8a94a6" }} />
                        ),
                      },
                    }}
                  >
                    {getUpcomingSaturdays().map((date) => (
                      <MenuItem key={date} value={date}>
                        {formatDate(date)}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={12}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Course"
                    required
                    value={formData.course}
                    onChange={handleChange("course")}
                    error={!!errors.course}
                    helperText={errors.course}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <MenuBookOutlinedIcon fontSize="small" sx={{ mr: 1, color: "#8a94a6" }} />
                        ),
                      },
                    }}
                  >
                    <MenuItem value="">Select Course</MenuItem>
                    {courseOptions.map((course) => (
                      <MenuItem key={course.value} value={course.value}>
                        {course.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Message (Optional)"
                    value={formData.message}
                    onChange={handleChange("message")}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <ChatBubbleOutlineOutlinedIcon
                            fontSize="small"
                            sx={{ mr: 1, mt: 1, alignSelf: "flex-start", color: "#8a94a6" }}
                          />
                        ),
                      },
                    }}
                  />
                </Grid>

                {/* Consent — required before submitting */}
                <Grid size={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        size="small"
                        checked={formData.termsAccepted}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, termsAccepted: e.target.checked }));
                          if (errors.termsAccepted) {
                            setErrors((prev) => ({ ...prev, termsAccepted: undefined }));
                          }
                        }}
                      />
                    }
                    label={
                      <Typography sx={{ fontSize: 13.5 }}>
                        I agree to the{" "}
                        <MuiLink href="/terms-and-conditions" target="_blank" rel="noopener noreferrer">
                          Terms &amp; Conditions
                        </MuiLink>{" "}
                        and{" "}
                        <MuiLink href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                          Privacy Policy
                        </MuiLink>
                        {/* , and I agree to be contacted by phone about my workshop.* */}
                      </Typography>
                    }
                  />
                  {errors.termsAccepted && (
                    <FormHelperText error sx={{ ml: 1.75 }}>
                      {errors.termsAccepted}
                    </FormHelperText>
                  )}
                  <Typography sx={{ fontSize: 12.5, color: "text.secondary", ml: 1.75, mt: 0.5 }}>
                    If the student is under 18, a parent or guardian should fill in this form.
                  </Typography>
                </Grid>

                {/* Cloudflare Turnstile */}
                <Grid size={12}>
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY as string}
                    onSuccess={(token) => {
                      setTurnstileToken(token);
                      setTurnstileError("");
                    }}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileError("Verification failed. Please retry.")}
                    options={{ theme: "light" }}
                  />
                  {turnstileError && (
                    <Typography sx={{ color: "#d32f2f", fontSize: 12.5, mt: 1 }}>
                      {turnstileError}
                    </Typography>
                  )}
                </Grid>

                <Grid size={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    endIcon={<SendOutlinedIcon fontSize="small" />}
                    onClick={handleSubmit}
                    disabled={submitting}
                    sx={{
                      py: 1.2,
                      borderRadius: 1.5,
                      fontSize: 14,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      background: "var(--primary)",
                      boxShadow: "none",
                      "&:hover": { background: "var(--primary)", filter: "brightness(0.92)" },
                    }}
                  >
                    {submitting ? "Submitting..." : "Submit Booking"}
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* RIGHT CARD */}
        <Grid size={{ xs: 12, lg: 4.5 }}>
          <Card
            elevation={0}
            sx={{ borderRadius: 3, border: "1px solid #e7edf4", background: "#f8fbfd", height: "100%" }}
          >
            <CardContent sx={{ p: { xs: 2, md: 3 }, height: "100%", display: "flex", flexDirection: "column" }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#172554", mb: 3 }}>
                Why Join Our Workshops?
              </Typography>
              <Stack spacing={4} sx={{ flex: 1, justifyContent: "space-between" }}>
                {benefits.map((item) => (
                  <Stack key={item.title} direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        border: `2px solid ${item.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: item.color,
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#172554" }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3, fontSize: 13 }}>
                        {item.description}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}