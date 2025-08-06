import { useFormContext } from "react-hook-form";
import { Box, Typography } from "@mui/material";

const StepReview = () => {
  const { getValues } = useFormContext();
  const data = getValues();

  debugger;
  return (
    <Box>
      {Object.entries(data).map(([key, value]) => (
        <Typography key={key} variant="body1">
          <strong>{key}:</strong> {value}
        </Typography>
      ))}
    </Box>
  );
};

export default StepReview;
