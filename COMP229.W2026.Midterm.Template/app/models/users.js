const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UsersSchema = new Schema({
  firstname: String,
  lastname: String,
  email: {
    type: String,
    unique: true,
    match: [/.+\@.+\..+/, "Please fill a valid e-mail address"]
  },
  passowrd: String,
  created: {
    type: Date,
    default: Date.now,
    immutable: true
  },
  updated: {
    type: Date,
    default: Date.now
  }
},
  {
    collection: "users"
  }
);

UsersSchema.virtual('id').get(function () {
  return this._id && this._id.toString();
});

UsersSchema.set('toJSON', {
  virtuals: true,
  versionKey:false,
  transform: function (doc, ret) {
    delete ret._id;
    delete ret.password;
    delete ret.passowrd;
  }
});

module.exports = mongoose.model('Users', UsersSchema);
