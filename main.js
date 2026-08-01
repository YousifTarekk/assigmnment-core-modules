//1- Write a function that logs the current file path and directory
function showFileAndDir(){
    console.log({
        file:__filename,
        dir:__dirname
    })
}
showFileAndDir();
// 2- Write a function that takes a file path and returns its file name.
const path= require("node:path")
function  fileName(){
    console.log(path.basename(__filename))
}
fileName()
// 3- Write a function that builds a path from an object
function buildPath(obj){
    return path.format(obj)
}
const pathName={
    dir:"Assignment2",
    name:"main",
    ext:"js"
}
console.log(buildPath(pathName))
// 4- Write a function that returns the file extension from a given file path
function extName(){
    return path.extname(__filename)
}
console.log(extName())
// 5- Write a function that parses a given path and returns its name and ext
function parses(){
    return{
        Name:path.parse(__filename).name,
        Ext:path.extname(__filename)
    }
}
console.log(parses())
// 6- Write a function that checks whether a given path is absolute
function checkAboslute(){
    console.log(path.isAbsolute(__dirname))
}
checkAboslute();
// // 7- Write a function that joins multiple segments
function multiple(){
    const filePath="src";
    const filePath2="/component/App.js";
    const result=path.join(filePath,filePath2);
    return result;
}
console.log(multiple())
// 8 -Write a function that resolves a relative path to an absolute one
function resolvePath(relativePath) {
    console.log(path.resolve(relativePath));
}

resolvePath("./index.js")
//9 - Write a function that resolves a relative path to an absolute one.
function joinPaths() {
    const path1="/folder1"
    const path2="/folder2/file.txt"
    const result=path.join(path1,path2)
    return result;
}
console.log(joinPaths());
// 10. Write a function that deletes a file asynchronously.
const fs=require("node:fs")
function deleteFile(filePath){
    fs.unlink(filePath, function(err){
        if(err){
            return console.log(err);
        }
        console.log(`${filePath} is deleted.`);
    })

}
deleteFile("./data1.txt")
//11. Write a function that creates a folder synchronously
function cerate(floderName){
    try{
        fs.mkdirSync(floderName);
        console.log("Success")

    }catch(err){
        console.log(err.message)

    }

}
cerate("test")
//12 -Write a function that creates a folder synchronously.
const {EventEmitter}=require("node:events");
const event = new EventEmitter();
event.on(
    "start",
    function() {
        console.log(" Welcome event triggered! ");
    }
)
event.emit("start");
//13. Emit a custom "login" event with a username parameter
event.on(
    "login",(username)=>{
        console.log(`User logged in:${username}`);
    }
)
event.emit("login","Ahmed");
// 14. Read a file synchronously and log its contents
function readFile(filePath){
    try{
        const content= fs.readFileSync(filePath,"utf8")
        console.log( "the file content =>",content)
    }catch(err){
        console.log(err.message)

    }


}
readFile("./data.txt")
//15. Write asynchronously to a file
function write(filePath,data){
    fs.writeFile(filePath,data,(err)=>{
        if(err){
            return console.log(err)

        }
        console.log("File saved successfully")
    })


}
write("./async.txt","Async save")

//16. Check if a directory exists
function check(path){
    console.log(fs.existsSync(path))
}
check("./test")
//17. Write a function that returns the OS platform and CPU architecture.
const os=require("node:os")
function getInfo(){
    return {
        Platform:os.platform(),
        Arch:os.arch(),
    }
}

console.log(getInfo())
//18. Use a readable stream to read a file in chunks and log each chunk.
function readable(path){
    const stream= fs.createReadStream(path,{encoding:"utf8"})
    stream.on("data",function(data){
        console.log(data)
    })
    stream.on("end",function(data){
        console.log("end")
    })
    stream.on("error",function(err){
        console.log(err.message)
    })
}
readable("./data.txt")
//19. Use readable and writable streams to copy content from one file to another
function create(source,dest){
    const readStream=fs.createReadStream(source)
    const writeStream=fs.createWriteStream(dest)
    readStream.pipe(writeStream);
    writeStream.on("finish",()=>{
        console.log("written")
    })
    readStream.on("error",(err)=>{
        console.log(err.message)
    })
    writeStream.on("error",(err)=>{
        console.log(err.message)
    })
}
create("./data.txt","./data-copy.txt")
// 20. Create a pipeline that reads a file, compresses it, and writes it to another file.
const zlib = require("node:zlib");
const { pipeline } = require("node:stream");

function compressFile(source, destination) {

    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(destination);
    const gzip = zlib.createGzip();

    pipeline(
        readStream,
        gzip,
        writeStream,
        (err) => {
            if (err) {
                return console.log(err.message);
            }

            console.log("File compressed successfully.");
        }
    );
}

compressFile("./data.txt", "./data.txt.gz");


