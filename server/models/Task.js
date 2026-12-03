import { Schema, model } from "mongoose";


const taskSchema = new Schema({
    titile:{type: String, required: true, trim: true},
    description: {type: String, trim: true},
    status: {type: String,
        enum: ['pending', 'in progress', 'done']},
    tags: [
    {type: String, lowercase: true, trim: true}
  ],
    createdby: {}
},{
    timestamps: true
})

export default model("Task", taskSchema)