import { TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

const StepAccount = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <TextField
        fullWidth
        label="Username"
        {...register("username")}
        error={!!errors.username}
        helperText={
          typeof errors.username?.message === "string"
            ? errors.username.message
            : ""
        }
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        type="password"
        label="Password"
        {...register("password")}
        error={!!errors.password}
        helperText={
          typeof errors.password?.message === "string"
            ? errors.password.message
            : ""
        }
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        type="password"
        label="Confirm Password"
        {...register("confirmPassword")}
        error={!!errors.confirmPassword}
        helperText={
          typeof errors.confirmPassword?.message === "string"
            ? errors.confirmPassword.message
            : ""
        }
      />
    </>
  );
};

export default StepAccount;
