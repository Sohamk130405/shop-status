import mongoose, { Schema, type Document } from "mongoose";

export interface IShopStatus extends Document {
  date: Date;
  status: "open" | "closed";
  reason: string;
  updatedAt: Date;
}

const ShopStatusSchema = new Schema<IShopStatus>(
  {
    date: {
      type: Date,
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      required: true,
    },
    reason: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ShopStatus ||
  mongoose.model<IShopStatus>("ShopStatus", ShopStatusSchema);
