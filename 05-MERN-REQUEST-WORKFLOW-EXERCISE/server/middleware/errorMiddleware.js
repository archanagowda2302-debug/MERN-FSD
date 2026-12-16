
const errorMiddleware = (err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let errors;


  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";

    errors = Object.values(err.errors).map(
      (item) => item.message
    );
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid request id";
  }


  if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  }

  const response = {
    success: false,
    message
  };

  if (errors) {
    response.errors = errors;
  }

  res.status(statusCode).json(response);
};

export default errorMiddleware;
