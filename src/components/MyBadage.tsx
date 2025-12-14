import Chip from "@mui/material/Chip";

export type Stage = "Sales" | "Integration" | "Live" | "Support" | "Other";

interface MyBadageProps {
  label: string;
  stage: Stage;
}

const stageColors: Record<Stage, { bg: string; color: string }> = {
  Sales: {
    bg: "#E3F2FD",
    color: "#1976D2",
  },
  Integration: {
    bg: "#FFF8E1",
    color: "#F9A825",
  },
  Live: {
    bg: "#E8F5E9",
    color: "#2E7D32",
  },
  Support: {
    bg: "#FCE4EC",
    color: "#C2185B",
  },

  Other: {
    bg: "#dadee8",
    color: "#5e6169",
  },
};

export default function MyBadage({ label, stage }: MyBadageProps) {
  const colors = stageColors[stage];

  return (
    <Chip
      label={label}
      size="small"
      sx={{
        backgroundColor: colors.bg,
        color: colors.color,
        fontWeight: 600,
        px: 1,
      }}
    />
  );
}
