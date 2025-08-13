import mongoose, { Schema, Document, Types} from 'mongoose';
export interface ITask extends Document {
  title: string;
  description?: string;
  status: 'pending' | 'in-progress' | 'completed';
  assigned? : Types.ObjectId | 'null'
}

const TaskSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending',
      assigned : {type: Schema.Types.ObjectId, ref: 'User',default: null }
    },
   
  },
);
export default mongoose.model<ITask>('Task', TaskSchema);


