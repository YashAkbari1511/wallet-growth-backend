const Emi = require('../models/Emi');

module.exports = {
  getAll: async (req, res) => {
    try {
      const { search } = req.query;
      let query = {};
      if (search) {
        query = { name: { $regex: search, $options: 'i' } };
      }
      const items = await Emi.find(query).sort({ _id: -1 });
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getOne: async (req, res) => {
    try {
      const item = await Emi.findById(req.params.id);
      if (!item) return res.status(404).json({ error: 'Not found' });
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  create: async (req, res) => {
    try {
      const item = new Emi(req.body);
      const savedItem = await item.save();
      res.status(201).json(savedItem);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  update: async (req, res) => {
    try {
      const updatedItem = await Emi.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
      if (!updatedItem) return res.status(404).json({ error: 'Not found' });
      res.json(updatedItem);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  remove: async (req, res) => {
    try {
      const deletedItem = await Emi.findByIdAndDelete(req.params.id);
      if (!deletedItem) return res.status(404).json({ error: 'Not found' });
      res.json({ message: 'Deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
