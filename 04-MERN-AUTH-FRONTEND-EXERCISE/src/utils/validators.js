
export const validateRegister = (form) => {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Name is required";
  }

  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
  ) {
    errors.email = "Enter a valid email";
  }

  if (!form.password) {
    errors.password = "Password is required";
  } else if (form.password.length < 8) {
    errors.password = "Password must have at least 8 characters";
  } else if (!/[A-Z]/.test(form.password)) {
    errors.password = "Password needs an uppercase letter";
  } else if (!/[a-z]/.test(form.password)) {
    errors.password = "Password needs a lowercase letter";
  } else if (!/[^A-Za-z0-9]/.test(form.password)) {
    errors.password = "Password needs a special character";
  }

  if (form.age === "") {
    errors.age = "Age is required";
  } else if (
    !Number.isInteger(Number(form.age)) ||
    Number(form.age) < 18
  ) {
    errors.age = "Age must be a whole number of 18 or above";
  }

  return errors;
};

export const validateLogin = (form) => {
  const errors = {};

  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
  ) {
    errors.email = "Enter a valid email";
  }

  if (!form.password) {
    errors.password = "Password is required";
  }

  return errors;
};
