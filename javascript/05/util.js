function printLinks(people){
    for(var i=0;i<people.length;i++){
        console.log("联系人："+people[i].name+"，电话号码："+people[i].tel);    
    }
}

function isEmpty(val){
    if(val.trim().length===0){
        return true;
    }
    else{
        return false;
    }
}
function isSame(name,num){
    var flag=false;
    for(var i=0;i<num.length;i++){
        if(name===num[i].name){
            flag=true;
            break;
        }
    }
    return flag;
}
function add(){
    var name=prompt(`输入姓名`);
    if (isEmpty(name)) {
        alert("姓名不能为空");
        return;
    }
    if (isSame(name, links)) {
        alert("该姓名已存在");
        return;
    }
    var tel=prompt(`输入电话`);
    if (isEmpty(name)) {
        alert("电话不能为空");
        return;
    }
    if (isSame(name, links)) {
        alert("该电话已存在");
        return;
    }
    links.push[{
        name:name,
        tel:tel
    }]
}