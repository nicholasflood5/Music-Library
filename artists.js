// Defines API endpoints


const router = require('express').Router();
const ctrl = require('../controllers/artistsController');

router.get('/', ctrl.getAll);
router.post('/', ctrl.create);
router.delete('/:id', ctrl.delete);

module.exports = router;