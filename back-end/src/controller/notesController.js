const expres = require('express');
const { Note } = require('../../models/Note')

const getNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({ createdAt: 1 });
        res.status(200).json(notes);
    } catch (err) {
        console.log('there is an error in the getNotes function', err);
        res.status(500).json({ message: "internal server error" });
    }

};

const postNotes = async (req, res) => {
    try {
        const { title, content } = req.body;
        const newNote = new Note({ title, content });
        await newNote.save();
        res.status(201).json({ message: "note created successfully" });
    } catch (err) {
        console.log("error in create note controller", err);
        res.status(500).json({ message: "internal server error" })
    }
}

const putNotes = async (req, res) => {
    try {
        const { title, content } = req.body;
        await Note.findByIdAndUpdate(req.params.id, { title, content });
        res.status(201).json({ message: ' note updated successfully!' });
    } catch (err) {
        console.log("error in put note controller", err);
        res.status(500).json({ message: "internal server error" })
    }

}

const deleteNotes = async (req, res) => {
    try {
        await Note.findByIdAndDelete(req.params.id);
        res.status(201).json({ message: ' note deleted successfully!' });
    } catch (err) {
        console.log("error in delete note controller", err);
        res.status(500).json({ message: "internal server error" });
    }
}
const getNoteById = async (req, res) => {
    try {
        const theNote = await Note.findById(req.params.id);
        if (!theNote) return res.json({ message: "note not found" });
        res.status(201).json(theNote);
    } catch (err) {
        console.log("error in get by Id controller", err);
        res.status(500).json({ message: "internal server error" });
    }
}

module.exports = { getNotes, postNotes, putNotes, deleteNotes, getNoteById };