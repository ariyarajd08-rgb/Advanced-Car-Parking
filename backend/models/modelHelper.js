const mongoose = require('mongoose');
const JsonModel = require('../config/jsonDb');

function createModel(modelName, schemaDef, defaultData = []) {
  // Define Mongoose Schema and Model
  const schema = new mongoose.Schema(schemaDef, { timestamps: true });
  let MongooseModel;
  try {
    MongooseModel = mongoose.model(modelName);
  } catch (e) {
    MongooseModel = mongoose.model(modelName, schema);
  }

  // Create JSON Database Model
  const jsonModel = new JsonModel(modelName.toLowerCase() + 's', defaultData);

  // Return a proxy/wrapper that routes calls based on process.env.USE_MONGODB
  const wrapper = {
    find: (query) => process.env.USE_MONGODB === 'true' ? MongooseModel.find(query) : jsonModel.find(query),
    findOne: (query) => process.env.USE_MONGODB === 'true' ? MongooseModel.findOne(query) : jsonModel.findOne(query),
    findById: (id) => process.env.USE_MONGODB === 'true' ? MongooseModel.findById(id) : jsonModel.findById(id),
    create: (doc) => process.env.USE_MONGODB === 'true' ? MongooseModel.create(doc) : jsonModel.create(doc),
    findByIdAndUpdate: (id, update, options) => process.env.USE_MONGODB === 'true' ? MongooseModel.findByIdAndUpdate(id, update, options) : jsonModel.findByIdAndUpdate(id, update, options),
    updateOne: (query, update) => process.env.USE_MONGODB === 'true' ? MongooseModel.updateOne(query, update) : jsonModel.updateOne(query, update),
    deleteOne: (query) => process.env.USE_MONGODB === 'true' ? MongooseModel.deleteOne(query) : jsonModel.deleteOne(query),
    countDocuments: (query) => process.env.USE_MONGODB === 'true' ? MongooseModel.countDocuments(query) : jsonModel.countDocuments(query),
    
    get mongooseModel() { return MongooseModel; },
    get jsonModel() { return jsonModel; }
  };

  return wrapper;
}

module.exports = createModel;
