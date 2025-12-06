// const mongoose = require('mongoose');
//  const ProjectSchema = new mongoose.Schema({
//   name: {
//     name: String,
//     required: true
//   },
//   description: {
//     type: String,
//     required: true
//   },
//   status: {
//     type: String,
//     enum: ['Not Started', 'In Progress', 'Done'],
//   },
//   clientId:{
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Client',
//     required: true
//   }
//  });

//  module.exports = mongoose.model('Project', ProjectSchema);



const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Not Started', 'In Progress', 'Done'],
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  }
});

module.exports = mongoose.model('Project', ProjectSchema);
