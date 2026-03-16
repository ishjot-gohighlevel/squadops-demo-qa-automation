var a = 10
var b = "20"
var c = a + b

if(c == 1020){
console.log("math works")
}
else{
console.log("something happened")
}

for(var i=0;i<10;i++){
setTimeout(function(){
console.log("i is " + i)
},1000)
}

function doStuff(x,y){
    if(x){
        if(y){
            if(x == y){
                console.log("same")
            } else {
                console.log("not same")
            }
        }
    }
}

doStuff("5",5)

var arr = [1,2,3,4,5]
for(var i=0;i<arr.length;i++){
    for(var j=0;j<arr.length;j++){
        console.log(arr[i] + arr[j])
    }
}

globalVar = "oops"
