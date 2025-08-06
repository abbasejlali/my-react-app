import { MenuItem, TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

const StepPersonal = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <TextField
        fullWidth
        label="First Name"
        {...register("firstName")}
        error={!!errors.firstName}
        helperText={
          typeof errors.firstName?.message === "string"
            ? errors.firstName.message
            : ""
        }
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        label="Last Name"
        {...register("lastName")}
        error={!!errors.lastName}
        helperText={
          typeof errors.lastName?.message === "string"
            ? errors.lastName.message
            : ""
        }
        sx={{ mb: 2 }}
      />
      <TextField
        select
        fullWidth
        label="Gender"
        {...register("gender")}
        error={!!errors.gender}
        helperText={
          typeof errors.gender?.message === "string"
            ? errors.gender.message
            : ""
        }
      >
        <MenuItem value="">Select</MenuItem>
        <MenuItem value="male">Male</MenuItem>
        <MenuItem value="female">Female</MenuItem>
        <MenuItem value="other">Other</MenuItem>
      </TextField>
    </>
  );
};

export default StepPersonal;
