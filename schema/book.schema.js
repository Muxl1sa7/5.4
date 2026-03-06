const { Schema, model } = require("mongoose");

const Book = new Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 3
    },

    pages: {
      type: Number,
      required: true,
      min: 3
    },

    publishedYear: {
      type: Number,
      required: true
    },

    publishedHome: {
      type: String,
      required: true
    },

    imageUrl: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    period: {
      type: String,
      required: true
    },

    genre: {
      type: String,
      required: true,
      enum: [
        "Roman",
        "Comedy",
        "Horror",
        "Detective",
        "Science Fiction",
        "Fantasy",
        "Historical Fiction",
        "Biography"
      ]
    },

    authorInfo: {
      type: Schema.Types.ObjectId,
      ref: "author",
      required: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

module.exports = model("book", Book);