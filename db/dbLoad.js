// const mongoose = require("mongoose");
// require("dotenv").config({ path: "../.env" });

// const models = require("../modelData/models.js");

// const User = require("../db/userModel.js");
// const Photo = require("../db/photoModel.js");
// const SchemaInfo = require("../db/schemaInfo.js");

// const versionString = "1.0";

// async function dbLoad() {
//   console.log("DB_URL:", process.env.DB_URL);

//   try {
//     await mongoose.connect(process.env.DB_URL);
//     console.log("Successfully connected to MongoDB Atlas!");
//   } catch (error) {
//     console.error("Unable connecting to MongoDB Atlas!", error.message);
//     process.exit(1);
//   }

//   await User.deleteMany({});
//   await Photo.deleteMany({});
//   await SchemaInfo.deleteMany({});

//   const userModels = models.userListModel();
//   const mapFakeId2RealId = {};

//   for (const user of userModels) {
//     // Tạo login_name từ first_name + last_name, chữ thường, bỏ dấu cách
//     // Ví dụ: "Ian Malcolm" → "ianmalcolm"
//     const login_name = (user.first_name + user.last_name)
//       .toLowerCase()
//       .replace(/\s+/g, "");

//     const userObj = new User({
//       first_name: user.first_name,
//       last_name: user.last_name,
//       location: user.location,
//       description: user.description,
//       occupation: user.occupation,
//       login_name: login_name,
//       password: "123456", // password mặc định cho data cũ
//     });

//     try {
//       await userObj.save();
//       mapFakeId2RealId[user._id] = userObj._id;
//       user.objectID = userObj._id;
//       console.log(
//         "Adding user:",
//         user.first_name + " " + user.last_name,
//         "| login_name:",
//         login_name,
//         "| ID:",
//         user.objectID
//       );
//     } catch (error) {
//       console.error("Error create user", error.message);
//     }
//   }

//   mongoose.disconnect();
// }

// dbLoad();

const mongoose = require("mongoose");
require("dotenv").config({ path: "../.env" });

const models = require("../modelData/models.js");

const User = require("../db/userModel.js");
const Photo = require("../db/photoModel.js");
const SchemaInfo = require("../db/schemaInfo.js");

const versionString = "1.0";

async function dbLoad() {
  console.log("DB_URL:", process.env.DB_URL);

  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Successfully connected to MongoDB Atlas!");
  } catch (error) {
    console.error("Unable connecting to MongoDB Atlas!", error.message);
    process.exit(1);
  }

  await User.deleteMany({});
  await Photo.deleteMany({});
  await SchemaInfo.deleteMany({});

  const userModels = models.userListModel();
  const mapFakeId2RealId = {};

  // Load users
  for (const user of userModels) {
    const login_name = (user.first_name + user.last_name)
      .toLowerCase()
      .replace(/\s+/g, "");

    const userObj = new User({
      first_name: user.first_name,
      last_name: user.last_name,
      location: user.location,
      description: user.description,
      occupation: user.occupation,
      login_name: login_name,
      password: "123456",
    });

    try {
      await userObj.save();
      mapFakeId2RealId[user._id] = userObj._id;
      user.objectID = userObj._id;
      console.log("Adding user:", user.first_name, user.last_name, "| login_name:", login_name);
    } catch (error) {
      console.error("Error create user", error.message);
    }
  }

  // Load photos
  const photoModels = [];
  const userIDs = Object.keys(mapFakeId2RealId);
  userIDs.forEach(function (id) {
    photoModels.push(...models.photoOfUserModel(id));
  });

  for (const photo of photoModels) {
    const photoObj = await Photo.create({
      file_name: photo.file_name,
      date_time: photo.date_time,
      user_id: mapFakeId2RealId[photo.user_id],
    });
    photo.objectID = photoObj._id;

    if (photo.comments) {
      photo.comments.forEach(function (comment) {
        photoObj.comments = photoObj.comments.concat([
          {
            comment: comment.comment,
            date_time: comment.date_time,
            user_id: comment.user.objectID,
          },
        ]);
      });
    }

    try {
      await photoObj.save();
      console.log("Adding photo:", photo.file_name);
    } catch (error) {
      console.error("Error create photo", error.message);
    }
  }

  mongoose.disconnect();
  console.log("Done!");
}

dbLoad();