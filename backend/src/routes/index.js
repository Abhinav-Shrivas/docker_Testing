const express = require('express');
const projectController = require('../controller/project-controller')
const router = express.Router();

router.get('/get',projectController.getData);
router.post('/add',projectController.addData);
router.delete('/delete/:id',projectController.deleteData)
router.patch('/update/:id',projectController.updateData)

module.exports = router