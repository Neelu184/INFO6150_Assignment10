import { createTheme } from "@mui/material/styles";

const border = "#eae8e2";
const accent = "#e87532";
const accentDark = "#c85d22";

const theme = createTheme({
  palette: {
    primary: { main: accent, dark: accentDark, contrastText: "#ffffff" },
    text: { primary: "#252522", secondary: "#77766f" },
    background: { default: "#faf9f6", paper: "#ffffff" },
    divider: border,
    error: { main: "#c33d32" },
    success: { main: "#2f7d4f" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Manrope", sans-serif' },
    h2: { fontFamily: '"Manrope", sans-serif' },
    h3: { fontFamily: '"Manrope", sans-serif' },
    h4: { fontFamily: '"Manrope", sans-serif' },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 7,
          minHeight: 46,
          padding: "0 22px",
          fontSize: 13,
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 7,
          backgroundColor: "#fdfcf9",
          fontSize: 14,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: border },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#d8d5cb" },
          "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(232, 117, 50, 0.10)" },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: accent,
            borderWidth: 1,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { fontSize: 14, "&.Mui-focused": { color: accentDark } },
      },
    },
    MuiFormHelperText: {
      styleOverrides: { root: { marginLeft: 2, fontSize: 12 } },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { padding: "16px 24px", borderBottom: `1px solid ${border}`, fontSize: 14 },
        head: {
          backgroundColor: "#fdfcf9",
          color: "#77766f",
          fontSize: 12.5,
          fontWeight: 700,
          letterSpacing: 0.2,
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:last-child td, &:last-child th": { borderBottom: 0 },
          "&.MuiTableRow-hover:hover": { backgroundColor: "#fdfcf9" },
        },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 8, fontSize: 13.5 } },
    },
  },
});

export default theme;