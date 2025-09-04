import mongoose from "mongoose";
// create a schema
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true
    },
}, {timestamps: true})

// model create base of that schema
const Note = mongoose.model("Note", noteSchema)


export default Note