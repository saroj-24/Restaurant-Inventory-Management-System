import mongoose, { Document, Schema } from 'mongoose';
import { StockStatus } from '../types';

export interface IItem extends Document {
    name: string;
    quantity: number;
    unit: string;
    threshold: number;
    avgDailyUsage: number;
    image: string;
    description: string;
    category: string;
    status: StockStatus;
}

const ItemSchema = new Schema<IItem>(
    {
        name: { type: String, required: true, trim: true },
        quantity: { type: Number, required: true, min: 0 },
        unit: { type: String, required: true, trim: true },
        threshold: { type: Number, required: true, min: 0 },
        avgDailyUsage: { type: Number, required: true, min: 0 },
        image: { type: String, required: true },
        description: { type: String, required: true },
        category: { type: String, required: true },
        status: {
            type: String,
            enum: ['in_stock', 'low_stock', 'out_of_stock'],
            required: true,
            default: 'in_stock',
        },
    },
    { timestamps: true }
);

ItemSchema.pre('save', function (next) {
    if (this.quantity === 0) {
        this.status = 'out_of_stock';
    } else if (this.quantity < this.threshold) {
        this.status = 'low_stock';
    } else {
        this.status = 'in_stock';
    }

    next();
});

export const Item = mongoose.model<IItem>('Item', ItemSchema);
