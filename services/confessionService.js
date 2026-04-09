const VALID_CATEGORIES = ["bug", "deadline", "imposter", "vibe-code"]
let confessions = []
let lastConfessionId = 0

const isValidCategory = (category) => {
  return VALID_CATEGORIES.includes(category)
}

const validateConfessionData = (data) => {
  if (!data || !data.text) {
    return { valid: false, message: 'need text', status: 400 }
  }
  if (data.text.length === 0) {
    return { valid: false, message: 'too short', status: 400 }
  }
  if (data.text.length >= 500) {
    return { valid: false, message: 'text too big, must be less than 500 characters long buddy', status: 400 }
  }
  if (!isValidCategory(data.category)) {
    return { valid: false, message: 'category not in stuff', status: 400 }
  }
  return { valid: true }
}

const createConfession = (text, category) => {
  const newConfession = {
    // Generate a unique identifier by incrementing the last ID to ensure data integrity
    id: ++lastConfessionId,
    text: text,
    category: category,
    created_at: new Date()
  }
  confessions.push(newConfession)
  console.log("added one info " + newConfession.id)
  return newConfession
}

const getSortedConfessions = () => {
  // Sort by creation date descending so that users see the most recent confessions first
  return [...confessions].sort((a, b) => b.created_at - a.created_at)
}

const findConfessionById = (id) => {
  return confessions.find(confession => confession.id === id)
}

const findConfessionsByCategory = (category) => {
  // Reverse the filtered list to maintain consistency with the 'last-in, first-out' expectation of most feeds
  return confessions
    .filter(confession => confession.category === category)
    .reverse()
}

const deleteConfession = (id, token) => {
  const DELETE_TOKEN = process.env.DELETE_TOKEN || 'supersecret123'
  
  // Use a token-based check to prevent unauthorized data removal from the anonymous system
  if (token !== DELETE_TOKEN) {
    return { success: false, message: 'no permission', status: 403 }
  }
  
  const confessionIndex = confessions.findIndex(item => item.id === id)
  if (confessionIndex === -1) {
    return { success: false, message: 'not found buddy', status: 404 }
  }
  
  const deletedItems = confessions.splice(confessionIndex, 1)
  console.log("deleted something")
  return { success: true, item: deletedItems[0] }
}


module.exports = {
  isValidCategory,
  validateConfessionData,
  createConfession,
  getSortedConfessions,
  findConfessionById,
  findConfessionsByCategory,
  deleteConfession
}
