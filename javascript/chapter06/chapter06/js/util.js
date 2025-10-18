//判断一个年份是闰年还是平年
function isLeap(year){
    if((year%4===0&&year%100!==0)|| year%400===0) {
        return true;
    }else{
       return false;
    }
}

//根据数量和符号打印多个图形。
function printStar(chr,num) {
    var str = '';
    for(var i = 0 ;i<num;i++) {
        str = str+chr;
    }
    console.log(str);
}

/*
1、写一个函数，该函数用于判断某个数是不是奇数
2、写一个函数，该函数用于对数组求和。
3、写一个函数，该函数用于得到数组中的最大值
4、写一个函数，该函数用于得到数组中的最小值
5、写一个函数，得到某年某月的天数
*/
function isOdd(num) {
    if(num%2!==0) {
        return true
    }else{
        return false;
    }
}
//array就是数组的形式参数
function getSumOfArray(array) {
    var sum = 0 ; 
    for(var i =0 ; i<array.length;i++) {
        sum = sum+array[i];
    }
    return sum;
}

function getMaxOfArray(array) {
    var max = array[0];
    for(var i=1;i<array.length;i++) {
        if(array[i]>max) {
            max = array[i];
        }
    }
    return max ; 
}

function getMinOfArray(array) {
    var min = array[0];
    for(var i=1;i<array.length;i++) {
        if(array[i]<min) {
            min = array[i];
        }
    }
    return min ; 
}


//2024 2==>29
//2024 3==>31
function getDayNum(year,month) {
    var days ;
    if(month<1 || month>12) {
        return "月份必须在1-12之间";
    }
    if(month===1 || month===3 || month===5 || month===7 || month===8 || month===10 || month===12 ) {
        days = 31;
    }else if (month===2) {
        days = 28
    }else{
        days = 30
    }
    //如果是闰年则2月份是29天
    if(isLeap(year)) {
        //闰年情况
        days = 29;
    }
    return year+"是"+(isLeap(year)?"闰年":"平年")+"对应的"+month+"月份天数是:"+days;

}



function addZero(val) {
    if(val<10) {
        return '0'.concat(val);
    }else{
        return val;
    }
}

function transWeekToChinese(value) {
    var targetValue = "" ; 
    switch(value) {
        case 0 :
            targetValue="星期天";
            break;
        case 1:
            targetValue="星期一";
            break;
        case 2:
            targetValue="星期二";
            break;
        case 3:
            targetValue="星期三";
            break;
        case 4:
            targetValue="星期四";
            break;
        case 5:
            targetValue="星期五";
            break;
        case 6:
            targetValue="星期六";
            break;
    }
    return targetValue;
}

//判断字符串是否为空
function isEmpty(val) {
    if(val.trim().length===0) {
        return true;
    }else{
        return false;
    }
}

//验证是否有相同的人
function isExists(name,linkmans) {
    var flag = false;
    for(var i = 0 ;i<linkmans.length;i++) {
        if(name===linkmans[i].name) {
            flag = true;
            break;
        }
    }
    return flag ; 
}


function findIndexByNameFromLinks(name,linkmans) {
    var index = -1;

    for(var i = 0 ;i<linkmans.length;i++) {
        if(name===linkmans[i].name) {
            index = i;
            break;
        }
    }

    return index ; 
}




function getChineseDate(){
    var dateObj = new Date();
    //获取年份
    var year = dateObj.getFullYear();
    //获取月份 [手动+1]
    var month = dateObj.getMonth()+1;
    //获取天数
    var date = dateObj.getDate();
    //时
    var hour = dateObj.getHours();
    //分
    var minutes =dateObj.getMinutes();
    //秒
    var seconds= dateObj.getSeconds();
    //星期
    var day  = dateObj.getDay();
    var dateInfo = year+"-"+addZero(month)+"-"+addZero(date)+" " +addZero(hour)+":"+addZero(minutes)+":"+addZero(seconds);
    return dateInfo;
}
