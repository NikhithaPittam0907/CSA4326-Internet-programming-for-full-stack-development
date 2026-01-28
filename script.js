window.onload = function () {
    if (localStorage.getItem("visitCount")===null){
        localStorage.setItem("visitCount",0);
    }
    document.getElementById("count").innerHTML=
        "Visit Count:"+localStorage.getItem("visitCount");
};
function getResult(){
    var reg=document.getElementById("regno").value;
    var output=document.getElementById("result");
    var xhr=new XMLHttpRequest();
    xhr.open("GET","results.json",true);
    xhr.onload=function () {
        var data=JSON.parse(this.responseText);
        var found=false;
        for(var i=0;i<data.students.length;i++){
            if(data.students[i].regno===reg){
                output.innerHTML=
                    "Name:"+data.students[i].name+"<br>"+
                    "Marks:"+data.students[i].marks+"<br>"+
                    "Result:"+data.students[i].result;
                found=true;
                break;
            }
        }
        if(!found){
            output.innerHTML="Result Not Found";
        }
    };
    xhr.send();
}
function clearPage(){
    document.getElementById("regno").value="";
    document.getElementById("result").innerHTML="";
}
function visitPage(){
    var count=localStorage.getItem("visitCount");
    count++;
    localStorage.setItem("visitCount",count);
    document.getElementById("count").innerHTML=
        "Visit Count:"+count;
}
