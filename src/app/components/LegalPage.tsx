//src\app\components\LegalPage.tsx
import { Box, Typography } from "@mui/material";

export interface LegalSection {
  heading: string;
  points?: string[];
  bullets?: string[];
}

const UPDATED = "16 December 2026";

export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro?: string[];
  sections: LegalSection[];
}) {
  return (
    <Box sx={{ maxWidth: 800, mx: "auto", px: 3, py: 6 }}>
      {/* Green box: only the title and last-updated date */}
      <Box
        sx={{
          background: "var(--primary-light, #ecfdf5)",
          borderLeft: "6px solid var(--primary)",
          borderRadius: "0 16px 16px 0",
          px: 3,
          py: 3,
          mb: 4,
        }}
      >
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: "#0f172a" }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
          Last updated: {UPDATED}
        </Typography>
      </Box>

      {intro?.map((text) => (
        <Typography key={text} sx={{ mb: 1.5, lineHeight: 1.7 }}>
          {text}
        </Typography>
      ))}

      {sections.map((section) => (
        <Box key={section.heading} sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            component="h2"
            sx={{ fontWeight: 700, mb: 1.5, pb: 1, color: "var(--primary)", borderBottom: "1px solid #e5e7eb" }}
          >
            {section.heading}
          </Typography>
          {section.points?.map((text) => (
            <Typography key={text} sx={{ mb: 1.5, lineHeight: 1.7 }}>
              {text}
            </Typography>
          ))}
          {section.bullets && (
            <Box component="ul" sx={{ pl: 3, mt: 0, mb: 1.5 }}>
              {section.bullets.map((text) => (
                <Typography key={text} component="li" sx={{ mb: 0.75, lineHeight: 1.7 }}>
                  {text}
                </Typography>
              ))}
            </Box>
          )}
        </Box>
      ))}

      <Box sx={{ mt: 5, p: 3, borderRadius: 2, border: "1px solid #e7edf4", background: "#f8fbfd" }}>
        <Typography sx={{ fontWeight: 700, mb: 1 }}>Contact us</Typography>
        <Typography variant="body2">Email: eacg.consulting@gmail.com</Typography>
        <Typography variant="body2">Phone: +91 9499953257</Typography>
        <Typography variant="body2">
          Address: B4, Lumiers Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, Tamil Nadu, India
        </Typography>
        <Typography variant="body2">Timing: Mon–Fri, 9 AM – 6 PM</Typography>
      </Box>
    </Box>
  );
}