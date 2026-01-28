
export const validation = (schema) => {
  return (req, res, next) => {
    let data;

    if (schema.body) {
      data = schema.body.validate(req.body, { abortEarly: false });
    } else if (schema.params) {
      data = schema.params.validate(req.params, { abortEarly: false });
    } else if (schema.query) {
      data = schema.query.validate(req.query, { abortEarly: false });
    }

    if (data?.error) {
      return res.status(400).json({ error: data.error.details.map(e => e.message) });
    }

    next();
  };
};
