const Investment = require('../models/Investment');

module.exports = {
  getAll: async (req, res) => {
    try {
      const { search } = req.query;
      let query = {};
      if (search) {
        query = { title: { $regex: search, $options: 'i' } };
      }
      const items = await Investment.find(query).sort({ _id: -1 });
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getOne: async (req, res) => {
    try {
      const item = await Investment.findById(req.params.id);
      if (!item) return res.status(404).json({ error: 'Not found' });
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  create: async (req, res) => {
    try {
      const item = new Investment(req.body);
      const savedItem = await item.save();
      res.status(201).json(savedItem);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  update: async (req, res) => {
    try {
      const updatedItem = await Investment.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
      if (!updatedItem) return res.status(404).json({ error: 'Not found' });
      res.json(updatedItem);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  remove: async (req, res) => {
    try {
      const deletedItem = await Investment.findByIdAndDelete(req.params.id);
      if (!deletedItem) return res.status(404).json({ error: 'Not found' });
      res.json({ message: 'Deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
