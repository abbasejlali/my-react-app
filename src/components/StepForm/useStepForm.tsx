import { yupResolver } from "@hookform/resolvers/yup";
import StepPersonal from "./steps/StepPersonal";
import StepContact from "./steps/StepContact";
import StepAccount from "./steps/StepAccount";
import StepReview from "./steps/StepReview";
import type { FormValues } from "./types";
import { validationSchemas } from "../../validation/schema";
import { useState } from "react";
import { useForm } from "react-hook-form";

function useStepForm() {
  //  constants
  const steps = ["Personal Info", "Contact Info", "Account Info", "Review"];
  const [activeStep, setActiveStep] = useState(0);

  // validations
  const methods = useForm<FormValues>({
    resolver: yupResolver(validationSchemas[activeStep] as any),
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: "",
      email: "",
      phone: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  //   functions
  const onNext = async () => {
    const isValid = await methods.trigger(); // فقط همون مرحله ولید میشه
    if (isValid) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const onBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const onSubmit = methods.handleSubmit((data) => {
    console.log("✅ Final data:", data);
    alert("Form submitted successfully!");
  });

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return <StepPersonal />;
      case 1:
        return <StepContact />;
      case 2:
        return <StepAccount />;
      case 3:
        return <StepReview />;
      default:
        return null;
    }
  };

  return {
    renderStep,
    onSubmit,
    onBack,
    onNext,
    steps,
    activeStep,
    methods,
  };
}

export default useStepForm;
