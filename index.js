const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDefinition = protoLoader.loadSync('./todo.proto',{
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true

});

const protoDescriptor = grpc.loadPackageDefinition(packageDefinition);
var todoService = protoDescriptor.TodoService;

const client = new todoService('0.0.0.0:50051',grpc.credentials.createInsecure());

client.ListTodos({},(err,todos)=>{
  console.log(err, todos);
  if(!err){
    client.CreateTodo({id:3,title:'third todo',content:'yoo'},(err,todo)=>{
      if(!err){
        console.log('created a new todo');
        client.ListTodos({},(err,todos)=>{
          console.log('after insertaion', todos);
        })
      }else{
        console.log(err);
      }
    })
    console.log(todos);
  }
})



