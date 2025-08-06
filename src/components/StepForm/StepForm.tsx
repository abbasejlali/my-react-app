// src/components/StepForm/StepForm.tsx
import React from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Container,
  Typography,
  Box,
} from "@mui/material";
import { FormProvider } from "react-hook-form";
import useStepForm from "./useStepForm";

const StepForm: React.FC = () => {
  const { renderStep, onSubmit, onBack, onNext, steps, activeStep, methods } =
    useStepForm();

  return (
    <FormProvider {...methods}>
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Typography variant="h4" mb={3}>
          Multi-Step Form
        </Typography>

        <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <form onSubmit={onSubmit}>
          {renderStep()}

          <Box mt={3}>
            {activeStep > 0 && (
              <Button onClick={onBack} sx={{ mr: 2 }}>
                Back
              </Button>
            )}
            {activeStep < steps.length - 1 ? (
              <Button variant="contained" onClick={onNext}>
                Next
              </Button>
            ) : (
              <Button variant="contained" type="submit">
                Submit
              </Button>
            )}
          </Box>
        </form>
      </Container>
    </FormProvider>
  );
};

export default StepForm;
