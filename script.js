
document.getElementById('leaveForm').addEventListener('submit',function(e){
e.preventDefault();
let name=document.getElementById('name').value;
let date=document.getElementById('date').value;
let type=document.getElementById('type').value;
let li=document.createElement('li');
li.textContent=name+' - '+date+' - '+type;
document.getElementById('leaveList').appendChild(li);
this.reset();
});
