const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { ensureAuth } = require('../middleware/auth');


router.get('/', taskController.list); // READ list of all items

router.get('/new', ensureAuth, taskController.newForm); // CREATE: show empty form to create a new item and save it (login required)
router.post('/', ensureAuth, taskController.create);
router.get('/:id/edit', ensureAuth, taskController.editForm); // UPDATE: show form to edit an existing item and save changes (login required)
router.put('/:id', ensureAuth, taskController.update);
router.delete('/:id', ensureAuth, taskController.remove); // DELETE: remove an existing item (login required)

module.exports = router;
