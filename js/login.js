  const form=document.querySelector("form")
        form.addEventListener("submit",(e)=>{
            e.preventDefault()
            const email=form.elements[0].value
            const password=form.elements[1].value

        fetch("https://68b1f2efa860fe41fd600835.mockapi.io/user",{
            method:"POST",
            
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({email,password})
        }).then(res=>res.json())
        .then(data=>{
            console.log(data);
            window.location.href="index.html"
        })
        })