import { TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

const StepContact = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <TextField
        fullWidth
        label="Email"
        {...register("email")}
        error={!!errors.email}
        helperText={
          typeof errors.email?.message === "string" ? errors.email.message : ""
        }
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        label="Phone"
        {...register("phone")}
        error={!!errors.phone}
        helperText={
          typeof errors.phone?.message === "string" ? errors.phone.message : ""
        }
      />
    </>
  );
};

export default StepContact;
