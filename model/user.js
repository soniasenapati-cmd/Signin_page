const mongoose = require("mongoose");

// mongoose.connect(
//   "mongodb+srv://Mithun824:Mithun%23824@cluster0.nk5aoal.mongodb.net/sonia?retryWrites=true&w=majority"
// )
// .then(() => console.log("MongoDB Connected"))
// .catch((err) => console.log(err));
// mongoose.connect("mongodb://127.0.0.1:27017/Sonia");
// mongoose.connect("mongodb+srv://SoniaSenapati:Sonia%402006@cluster0.slefhj.mongodb.net/test");

const userSchema = mongoose.Schema({
   
   name: String,
   email: String,
   password: String,

});

module.exports = mongoose.model("user", userSchema);
