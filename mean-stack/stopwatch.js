const startBtn = document.getElementById('start-btn')
const stopBtn = document.getElementById('stop-btn')
time = null
function showTime(){
    const currentTime = new Date(); 
    const time = `${currentTime.getHours()} : ${currentTime.getMinutes()} : ${currentTime.getSeconds()}`;
    document.getElementById('time').innerHTML= time;
}
showTime()

startBtn.addEventListener('click',()=>{
    if (!time) {
        showTime();
        time = setInterval(showTime, 1000); 
      }
})                                                           
stopBtn.addEventListener('click',()=>{
    clearInterval(time)
    time=null;
})