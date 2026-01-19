const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Admin access only" });
  }
};

const unitOnly = (req, res, next) => {
  if (req.user && req.user.role === "unit") {
    next();
  } else {
    return res.status(403).json({ message: "Unit access only" });
  }
};

module.exports = { adminOnly, unitOnly };
