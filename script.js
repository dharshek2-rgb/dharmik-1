function Password(){

    const Password = document.getElementById('p1').value
    const Password2 = document.getElementById('p1').value
    const message = document.getElementById('res').value

    if(password == ''|| password2 == ''){
        message.innerHTML = "Both Password Field Can't Be Empty"
        return false
    }
    if(password.length < 7 || password2.length < 7){
        message.innerHTML = "Password should be more than 6 char"
        return false
    }
    if(password !==password2){
        message.textcontent = "Password does not match"
        return false
    }
    else{
        message.textcontent = 'password matched!!'
        return true
    }

}