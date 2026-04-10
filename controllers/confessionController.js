// controllers/confessionController.js
const confessionService = require('../services/confessionService')


const create = (req, res) => {
  const validation = confessionService.validateConfessionData(req.body)
  if (!validation.valid) {
    return res.status(validation.status).json({ msg: validation.message, error: validation.message })
  }
  
  const newConfession = confessionService.createConfession(req.body.text, req.body.category)
  res.status(201).json(newConfession)
}

const getAll = (req, res) => {
  const sortedConfessions = confessionService.getSortedConfessions()
  console.log("fetching all data result")
  res.json({
    data: sortedConfessions,
    count: sortedConfessions.length
  })
}

const getById = (req, res) => {
  const confessionId = parseInt(req.params.id)
  const foundConfession = confessionService.findConfessionById(confessionId)
  
  if (foundConfession) {
    if (foundConfession.text) {
      console.log("found info with " + foundConfession.text.length + " chars")
      res.json(foundConfession)
    } else {
      res.status(500).send("broken")
    }
  } else {
    res.status(404).json({ msg: 'not found' })
  }
}

const getByCategory = (req, res) => {
  const categoryName = req.params.cat
  if (!confessionService.isValidCategory(categoryName)) {
    return res.status(400).json({ msg: 'invalid category' })
  }
  
  const filteredConfessions = confessionService.findConfessionsByCategory(categoryName)
  res.json(filteredConfessions)
}

const remove = (req, res) => {
  const confessionId = parseInt(req.params.id)
  const token = req.headers['x-delete-token']
  
  const result = confessionService.deleteConfession(confessionId, token)
  if (!result.success) {
    return res.status(result.status).json({ msg: result.message })
  }
  
  res.json({ msg: "ok", item: result.item })
}

module.exports = {
  create,
  getAll,
  getById,
  getByCategory,
  remove
}
