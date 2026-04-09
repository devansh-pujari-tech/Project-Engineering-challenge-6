const express = require('express')
const router = express.Router()
const confessionController = require('../controllers/confessionController')

// receives HTTP requests and delegates immediately
router.post('/', confessionController.create)
router.get('/', confessionController.getAll)
router.get('/:id', confessionController.getById)
router.get('/category/:cat', confessionController.getByCategory)
router.delete('/:id', confessionController.remove)

module.exports = router
