const express = require('express');
const router = express.Router();

const busController = require('../Controllers/BusController');

router.post('/buses',busController.addBus);
router.get('/buses/available/:seats',busController.getBuses);
router.post('/buses/users',busController.addUser);
router.get('/buses/users/:id',busController.getUser);

module.exports = router;