const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  first_name: { type: String },
  last_name: { type: String },
  location: { type: String },
  description: { type: String },
  occupation: { type: String },
  login_name: { type: String },
  password: { type: String },
  // role: {
  //   type: String,
  //   enum: ['user', 'admin'],  // chỉ cho phép 2 giá trị này
  //   default: 'user'           // mặc định là user thường
  // }
});

module.exports = mongoose.model.Users || mongoose.model("Users", userSchema);
