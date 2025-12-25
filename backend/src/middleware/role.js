module.exports = function role(requiredRole) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'No user' });

    // super_admin bypasses role checks
    if (req.user.role === 'super_admin') return next();

    const allowed = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!requiredRole) return next();

    if (allowed.includes(req.user.role)) return next();

    return res.status(403).json({ message: 'Forbidden' });
  };
};
