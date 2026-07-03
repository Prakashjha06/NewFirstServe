import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      enum: ["student", "staff", "admin", "super_admin"],
      default: "student",
    },

    avatar: {
        type: String,
        default: "",
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    refreshToken: {
      type: String,
      default: "",
      select: false,
    },
    otp: {
        type: String,
        default: "",
        select: false,
    },

    otpExpiry: {
        type: Date,
        default: null,
        select: false,
    },
    resume: {
  type: String,
  default: "",
},

skills: [
  {
    type: String,
  },
],

college: {
  type: String,
  default: "",
},

cgpa: {
  type: Number,
},

passingYear: {
  type: Number,
},

linkedin: {
  type: String,
  default: "",
},

github: {
  type: String,
  default: "",
},

portfolio: {
  type: String,
  default: "",
},
role: {
  type: String,
  enum: [
    "student",
    "recruiter",
    "admin",
    "super_admin",
  ],
  default: "student",
},
savedJobs: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
  },
],
  },
  {
    timestamps: true,
  }
  
);



userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return;
  }
  this.password = await bcrypt.hash(this.password, 10);

  
});


userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;