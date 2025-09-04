  let user="https://68b1f2efa860fe41fd600835.mockapi.io/user"
    let form=document.querySelector("form")
    form.addEventListener("submit",(e)=>{
        e.preventDefault()
        let obj={
            name:e.target[0].value,
            email:e.target[1].value,
            phone:`+998${e.target[2].value}`,
            password:e.target[3].value
        }
        fetch(user,{
            method:"POST",
            headers: {
            "Content-Type": "application/json"
            },
            body:JSON.stringify(obj)
        }).then(res=>res.json())
        .then(data=>{
            console.log(data);
            window.location.href="login.html"
        })
        })