const express = require("express");
const app = express();
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const AuthRouter = require('./routes/AuthRouter');
const middleware = require('./middleware/auth');
const CommentRouter = require("./routes/CommentRouter");
const path = require("path");
require("dotenv").config();
const url =
  "mongodb+srv://LazySunday:rzKhrh69-V8Uhax@cluster0.rmrs8cr.mongodb.net/photosharing?appName=Cluster0";

dbConnect(url);

app.use(cors());
app.use(express.json());
app.use("/admin", AuthRouter);

app.use('/', UserRouter);
app.use("/images", express.static(path.join(__dirname, "images")));
app.use('/commentsOfPhoto', middleware, CommentRouter);
app.use("/users", middleware, UserRouter);
app.use("/photos", middleware, PhotoRouter);

// app.get("/", (request, response) => {
//   response.send({ message: "Hello from photo-sharing app API!" });
// });

app.listen(8081, () => {
  console.log("server listening on port 8081");
});
