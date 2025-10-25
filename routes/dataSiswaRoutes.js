const express = require('express');
const dataSiswaController = require('../controllers/dataSiswaController');
const router = express.Router();

router.get('/', dataSiswaController.getAllDetail);
router.get('/:id', dataSiswaController.getbyid);
router.post('/', dataSiswaController.create);
router.put('/:id', dataSiswaController.update);
router.delete('/:id', dataSiswaController.remove);

module.exports = router;