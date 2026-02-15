import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title: String,
    description: String,
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active",
    },
    materials: {
        type: [
            {
                title: {
                    type: String,
                    required: true
                },
                description: String,
                type: {
                    type: String,
                    enum: ["PDF", "Video", "Article"],
                    default: "PDF"
                },
                url: {
                    type: String,
                    required: true
                },
                comments: {
                    type: [
                        {
                            user: {
                                type: mongoose.Schema.Types.ObjectId,
                                ref: "User",
                                required: true,
                            },
                            comment: {
                                type: String,
                                required: true
                            }
                        }
                    ],
                    default: [],
                },
            }
        ],
        default: [],
    },
    students: {
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            }
        ],
        default: [],
        validate: {
            validator: async function (ids) {
                if (!ids || ids.length === 0) return true;
                const UserModel = mongoose.model("User");
                const count = await UserModel.countDocuments({
                    _id: { $in: ids },
                    role: "Student",
                });
                return count === ids.length;
            },
            message: "All students must have role Student.",
        },
    },
}, { timestamps: true });

courseSchema.set('toJSON', {
    transform: (doc, ret) => {
        delete ret.__v;
        return ret;
    }
});

export default mongoose.model('Course', courseSchema);