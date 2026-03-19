// middleware/errorHandler.js
// Central error handling middleware — must be registered LAST in server.js

const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.stack || err.message);

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: `Invalid value for field '${err.path}': ${err.value}`,
    });
  }

  // Mongoose ValidationError (schema constraints)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return res.status(400).json({
      success: false,
      errors: messages,
    });
  }

  // Mongoose Duplicate Key Error (e.g., unique index)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      error: `A product with this '${field}' already exists`,
    });
  }

  // Generic server error fallback
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
