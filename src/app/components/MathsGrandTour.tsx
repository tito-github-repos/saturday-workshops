// "use client";

// import { Box, Typography, Grid, Card, Stack, Avatar } from "@mui/material";
// import BoltIcon from "@mui/icons-material/Bolt";
// import PublicIcon from "@mui/icons-material/Public";
// import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";

// const points = [
//   {
//     title: "Speed Calculation Techniques",
//     desc: "Shortcuts and methods to solve calculations faster and with confidence.",
//     icon: <BoltIcon sx={{ fontSize: 22 }} />,
//   },
//   {
//     title: "Real Life Applications",
//     desc: "Real-life applications of every topic in mathematics, discussed in depth.",
//     icon: <PublicIcon sx={{ fontSize: 22 }} />,
//   },
//   {
//     title: "Question & Answer Session",
//     desc: "An open Q&A session where you can clear your doubts about Maths.",
//     icon: <QuestionAnswerIcon sx={{ fontSize: 22 }} />,
//   },
// ];

// export default function MathsGrandTour() {
//   return (
//     <Box
//       component="section"
//       id="maths-grand-tour"
//       sx={{
//         pt: { xs: 3, md: 6 },
//         pb: { xs: 0, md: 0 },
//         px: { xs: 2, md: 6 },
//         backgroundColor: "var(--white)",
//       }}
//     >
//       <Box sx={{ maxWidth: 1200, mx: "auto" }}>
//         <Typography
//           variant="h5"
//           sx={{
//             fontWeight: 700,
//             fontSize: { xs: "1.5rem", md: "2rem" },
//             color: "var(--black)",
//             textAlign: "center",
//             mb: 3,
//           }}
//         >
//           Maths –{" "}
//           <Box component="span" sx={{ color: "var(--primary)" }}>
//             The Grand Tour
//           </Box>
//         </Typography>

//         <Grid container spacing={3}>
//           {points.map((p) => (
//             <Grid size={{ xs: 12, md: 4 }} key={p.title}>
//               <Card
//                 elevation={0}
//                 sx={{
//                   borderRadius: 3,
//                   border: "2px solid #e5e7eb",
//                   height: "100%",
//                   p: 2.5,
//                   transition: "0.22s",
//                   "&:hover": {
//                     border: "2px solid rgb(22, 163, 74)",
//                     transform: "translateY(-5px)",
//                     boxShadow: "rgba(22, 163, 74, 0.133) 0px 20px 48px",
//                   },
//                 }}
//               >
//                 <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
//                   <Avatar
//                     sx={{
//                       borderRadius: "30%",
//                       width: 42,
//                       height: 42,
//                       bgcolor: "var(--primary-light)",
//                       color: "var(--primary)",
//                       border: "1px solid rgb(187, 247, 208)",
//                     }}
//                   >
//                     {p.icon}
//                   </Avatar>
//                   <Box>
//                     <Typography
//                       variant="subtitle1"
//                       sx={{ fontWeight: 700, lineHeight: 1.3, color: "var(--primary)" }}
//                     >
//                       {p.title}
//                     </Typography>
//                     <Typography
//                       variant="body2"
//                       color="text.secondary"
//                       sx={{ fontSize: 13, mt: 0.75 }}
//                     >
//                       {p.desc}
//                     </Typography>
//                   </Box>
//                 </Stack>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//     </Box>
//   );
// }

"use client";

import { Box, Typography, Grid, Card } from "@mui/material";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import CalculateOutlinedIcon from "@mui/icons-material/CalculateOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";

const points = [
  {
    title: "Speed Calculations",
    desc: "Learn smart and faster calculation techniques.",
    icon: <BoltOutlinedIcon sx={{ fontSize: 28 }} />,
  },
  {
    title: "Real-Life Applications",
    desc: "Discover how every Maths topic applies to everyday life.",
    icon: <CalculateOutlinedIcon sx={{ fontSize: 28 }} />,
  },
  {
    title: "Maths Q&A",
    desc: "Ask questions and discuss mathematical concepts.",
    icon: <ForumOutlinedIcon sx={{ fontSize: 28 }} />,
  },
];

export default function MathsGrandTour() {
  return (
    <Box
      component="section"
      id="maths-grand-tour"
      sx={{
        py: { xs: 3, md: 4 },
        px: { xs: 2, md: 6 },
        backgroundColor: "#eef7f1",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          fontSize: { xs: "1.5rem", md: "2rem" },
          color: "#14532d",
          textAlign: "center",
        }}
      >
        Maths –{" "}
        <Box component="span" sx={{ color: "var(--primary)" }}>
          The Grand Tour
        </Box>
      </Typography>

      <Typography
        variant="body1"
        sx={{
          textAlign: "center",
          color: "rgb(107, 114, 128)",
          fontSize: { xs: "0.9rem", md: "1rem" },
          mt: 1,
          mb: 3,
        }}
      >
        Explore mathematics beyond textbooks through techniques, practical
        applications and interactive discussions.
      </Typography>

      <Grid container spacing={3}>
        {points.map((p) => (
          <Grid size={{ xs: 12, md: 4 }} key={p.title}>
            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                backgroundColor: "var(--white)",
                height: "100%",
                p: 3,
                textAlign: "center",
                transition: "0.22s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "rgba(22, 163, 74, 0.133) 0px 20px 48px",
                },
              }}
            >
              <Box
                sx={{
                  color: "var(--primary)",
                  display: "flex",
                  justifyContent: "center",
                  mb: 1.5,
                }}
              >
                {p.icon}
              </Box>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, color: "var(--black)", mb: 1 }}
              >
                {p.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgb(107, 114, 128)" }}
              >
                {p.desc}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}