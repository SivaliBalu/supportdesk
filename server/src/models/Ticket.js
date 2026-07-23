import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    ticket_number: {
      type: String,
      unique: true,
      required: true,
    },

    project_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    raised_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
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
        "in-progress",
        "resolved",
        "closed",
      ],
      default: "open",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Ticket || mongoose.model("Ticket", ticketSchema);