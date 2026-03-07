document.getElementById('sign-in').addEventListener('click', ()=>{
   const inputAdmin=document.getElementById('input-admin');
   const admin=inputAdmin.value ;
   const inputPassword=document.getElementById('input-password');
   const password=inputPassword.value ;
   if(admin === 'admin' && password =='admin123' ){
    window.location.assign('./dashboard.html')
   }else{
     alert('SignIN failed')
     return
   }
})
