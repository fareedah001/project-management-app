
const Project = require('../models/Project');
const Client = require('../models/Client');

//  const graphql = require('graphql');
const {GraphQLObjectType,
    GraphQLID,
    GraphQLString, 
    GraphQLSchema,
    GraphQLList,
    GraphQLNonNull,
    GraphQLEnumType
    
} = require('graphql');

// project Type
const ProjectType = new GraphQLObjectType({
name:'Project',
fields:()=>({
id:{type:GraphQLID},
name:{type:GraphQLString},
description:{type:GraphQLString},
status:{type:GraphQLString},
client:{
    type:ClientType,
    resolve(parent,args){
        return Client.findById(parent.clientId);
    }
}



})
});
// client Type
const ClientType = new GraphQLObjectType({
name:'Client',
fields:()=>({
id:{type:require('graphql').GraphQLID},

name:{type:require('graphql').GraphQLString},
email:{type:require('graphql').GraphQLString},
phone:{type:require('graphql').GraphQLString},

})
});

const RootQuery = new GraphQLObjectType({
name:'RootQueryType',
fields:()=>({
     projects:{
type: new GraphQLList(ProjectType),
resolve(parent,args){
    return Project.find();
},
    },
    project:{
        type:ProjectType,
        args:{id:{type:require('graphql').GraphQLID}},
        resolve(parent,args){
            return Project.findById(args.id);
        }
    },
    clients:{
type: new GraphQLList(ClientType),
resolve(parent,args){
    return Clients.find();
},
    },
    client:{
        type:ClientType,
        args:{id:{type:require('graphql').GraphQLID}},
        resolve(parent,args){
            return Clients.findById(args.id);
        }
    }
})
});
// Mutations
const mutation = new GraphQLObjectType ({
    name:"Mutations",
    fields:{
        // add a client
        addClient:{
type:ClientType,
args:{
    name:{type:GraphQLNonNull(GraphQLString)},
    email:{type:GraphQLNonNull(GraphQLString)},
    phone:{type:GraphQLNonNull(GraphQLString)},
},
resolve(parent,args){
    const client = new Client({
        name:args.name,
        email:args.email,
        phone:args.phone,
    }); 
    return client.save();
},
        },
// Delete a Client
deleteClient:{
    type:ClientType,
    args:{
        id:{type:GraphQLNonNull(GraphQLID)}
    },
    resolve(parent,args){
        return Client.findByIdAndRemove(args.id);
    },
},
// add project
addProject:{
    type:ProjectType,
    args:{

    name:{type:GraphQLNonNull(GraphQLString)},
    description:{type:GraphQLNonNull(GraphQLString)},
    status:{type: new GraphQLEnumType({
        name:'ProjectStatus',
        values:{
            'new':{value:'Not Started'},
            'progress':{value:'In Progress'},
            'completed':{value:'Completed'},
        }
    }),
    deafaultValue: "Not"
},
    clientId:{type:GraphQLNonNull(GraphQLID)

    

    },

    

    }
}

    },
});

module.exports = new GraphQLSchema({
    query:RootQuery,
    mutation,
});