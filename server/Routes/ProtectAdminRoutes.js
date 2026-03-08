const verifyToken = require('../middleware/AuthenticationMiddleware')


app.get('/api/admin/dashboard', verifyToken, (req,res)=>{
    if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  res.json({ message: "Welcome Admin" }); 
})