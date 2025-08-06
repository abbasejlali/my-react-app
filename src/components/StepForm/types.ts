// src/components/StepForm/types.ts

export type Step0Values = {
  firstName: string;
  lastName: string;
  gender: string;
};

export type Step1Values = {
  email: string;
  phone: string;
};

export type Step2Values = {
  username: string;
  password: string;
  confirmPassword: string;
};

// نوع کامل تمام فرم‌ها
export type FormValues = Step0Values & Step1Values & Step2Values;
