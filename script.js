// update year
document.getElementById('year').textContent = new Date().getFullYear();

// simple contact form demo (client-side)
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Cảm ơn! Tin nhắn đã gửi (demo). Thực hiện gửi thật qua backend hoặc form service.');
    form.reset();
  });
}
