const jsonserver=require('json-server')

const Server=jsonserver.create()

const middleWare=jsonserver.defaults()

const Route=jsonserver.router('db.json')

const PORT=process.env.PORT || 3000

Server.use(middleWare)
Server.use(Route)

Server.listen(PORT,()=>{
    console.log(`Server running at port number ${PORT}`);
    
})
