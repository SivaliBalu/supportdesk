import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    ticket_number: {
      type: String,
      unique: true,
    },

    project_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    raised_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    assigned_to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },

    status: {
      type: String,
      enum: [
        "open",
        "inprogress",
        "resolved",
        "closed", 
        "reopened"
      ],
      default: "open",
    }, 

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Ticket || mongoose.model("Ticket", ticketSchema);