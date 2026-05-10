const mongoose = require("mongoose");

async function dbConnect() {
  const uri =
    "mongodb+srv://LazySunday:rzKhrh69-V8Uhax@cluster0.rmrs8cr.mongodb.net/photosharing?appName=Cluster0";

  mongoose
    .connect(uri)
    .then(() => {
      console.log("Successfully connected to MongoDB Atlas!");
    })
    .catch((error) => {
      console.log("Unable to connect to MongoDB Atlas!");
      console.error(error);
    });
}

module.exports = dbConnect;
