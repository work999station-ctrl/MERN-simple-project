const express = require('express');
const {getNotes , postNotes , putNotes , deleteNotes ,getNoteById} = require('../controller/notesController');

const router = express.Router();


router.get('/' ,getNotes);
router.get('/:id' , getNoteById);

router.post('/' ,postNotes );

router.put('/:id' , putNotes);
router.delete('/:id' , deleteNotes);

module.exports = router ;