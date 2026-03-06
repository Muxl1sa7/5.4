const { Schema, model } = require("mongoose");

const Author = new Schema(
  {
    fulName: {
      type: String,
      required: [true, "Author name required"],
      trim: true,
      minlength: 3,
      maxlength: 50
    },

    birthData: {
      type: Date,
      required: true
    },

    deathData: {
      type: Date
    },

    period: {
      type: String,
      required: true,
      enum: ["Temuriylar davri", "Jadidlar davri", "Mustaqillik davri"]
    },

    bio: {
      type: String,
      required: true
    },

    work: {
      type: String,
      required: true
    },

    imageUrl: {
      type: String
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

Author.statics.findByFulName = function (name) {
  return this.findOne({ fulName: name });
};

module.exports = model("author", Author);