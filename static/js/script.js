/* LIVE PREVIEW */

const nameInput =
document.getElementById("name")

if(nameInput){

    nameInput.addEventListener("keyup", function(){

        document.getElementById("previewName")
        .innerHTML = this.value

    })

}

const emailInput =
document.getElementById("email")

if(emailInput){

    emailInput.addEventListener("keyup", function(){

        document.getElementById("previewEmail")
        .innerHTML = this.value

    })

}

const phoneInput =
document.getElementById("phone")

if(phoneInput){

    phoneInput.addEventListener("keyup", function(){

        document.getElementById("previewPhone")
        .innerHTML = this.value

    })

}

const skillsInput =
document.getElementById("skills")

if(skillsInput){

    skillsInput.addEventListener("keyup", function(){

        document.getElementById("previewSkills")
        .innerHTML = this.value

    })

}

const educationInput =
document.getElementById("education")

if(educationInput){

    educationInput.addEventListener("keyup", function(){

        document.getElementById("previewEducation")
        .innerHTML = this.value

    })

}

const experienceInput =
document.getElementById("experience")

if(experienceInput){

    experienceInput.addEventListener("keyup", function(){

        document.getElementById("previewExperience")
        .innerHTML = this.value

    })

}

const summaryInput =
document.getElementById("summary")

if(summaryInput){

    summaryInput.addEventListener("keyup", function(){

        document.getElementById("previewSummary")
        .innerHTML = this.value

    })

}

/* PHOTO UPLOAD */

const photoInput =
document.getElementById("photo")

if(photoInput){

    photoInput.addEventListener("change", function(event){

        const file =
        event.target.files[0]

        if(file){

            const reader =
            new FileReader()

            reader.onload = function(e){

                document.getElementById("previewPhoto").src =
                e.target.result

            }

            reader.readAsDataURL(file)

        }

    })

}

/* DARK MODE */

const darkBtn =
document.getElementById("darkModeBtn")

if(darkBtn){

    darkBtn.onclick = function(){

        document.body.classList.toggle("dark")

    }

}

/* PDF DOWNLOAD */

const downloadBtn =
document.getElementById("downloadBtn")

if(downloadBtn){

    downloadBtn.addEventListener("click", function(){

        const { jsPDF } = window.jspdf

        const doc = new jsPDF()

        const name =
        document.getElementById("previewName").innerText

        const email =
        document.getElementById("previewEmail").innerText

        const phone =
        document.getElementById("previewPhone").innerText

        const skills =
        document.getElementById("previewSkills").innerText

        const education =
        document.getElementById("previewEducation").innerText

        const experience =
        document.getElementById("previewExperience").innerText

        const summary =
        document.getElementById("previewSummary").innerText

        doc.text("ResumeNova AI", 20, 20)

        doc.text("Name: " + name, 20, 40)

        doc.text("Email: " + email, 20, 50)

        doc.text("Phone: " + phone, 20, 60)

        doc.text("Skills: " + skills, 20, 80)

        doc.text("Education: " + education, 20, 100)

        doc.text("Experience: " + experience, 20, 120)

        doc.text("Summary: " + summary, 20, 140)

        doc.save("resume.pdf")

    })

}

/* AI SUMMARY */

const summaryBtn =
document.getElementById("generateSummaryBtn")

if(summaryBtn){

    summaryBtn.addEventListener("click", function(){

        const skills =
        document.getElementById("skills").value

        const experience =
        document.getElementById("experience").value

        const summary =
        "Highly motivated Full Stack Developer skilled in " +
        skills +
        " with practical knowledge in " +
        experience +
        ". Passionate about building modern and user-friendly web applications."

        document.getElementById("summary").value =
        summary

        document.getElementById("previewSummary").innerHTML =
        summary

    })

}

/* TEMPLATE SWITCH */

const templateSelect =
document.getElementById("templateSelect")

if(templateSelect){

    templateSelect.addEventListener("change", function(){

        const preview =
        document.getElementById("resumePreview")

        preview.className = ""

        preview.classList.add("preview")

        preview.classList.add(this.value)

    })

}

/* SKILL SUGGESTIONS */

const skillsBox =
document.getElementById("skills")

if(skillsBox){

    skillsBox.addEventListener("keyup", function(){

        const text =
        this.value.toLowerCase()

        let suggestion = ""

        if(text.includes("python")){

            suggestion =
            "Suggested Skills: Flask, Django, APIs, Machine Learning"

        }

        else if(text.includes("html")){

            suggestion =
            "Suggested Skills: CSS, JavaScript, Responsive Design"

        }

        else if(text.includes("java")){

            suggestion =
            "Suggested Skills: Spring Boot, JDBC, OOP"

        }

        document.getElementById("suggestions")
        .innerHTML = suggestion

    })

}

/* SAVE RESUME */

const saveBtn =
document.getElementById("saveBtn")

if(saveBtn){

    saveBtn.addEventListener("click", function(){

        const formData =
        new FormData()

        formData.append(
        "name",
        document.getElementById("name").value
        )

        formData.append(
        "email",
        document.getElementById("email").value
        )

        formData.append(
        "phone",
        document.getElementById("phone").value
        )

        formData.append(
        "skills",
        document.getElementById("skills").value
        )

        formData.append(
        "education",
        document.getElementById("education").value
        )

        formData.append(
        "experience",
        document.getElementById("experience").value
        )

        formData.append(
        "summary",
        document.getElementById("summary").value
        )

        fetch("/save_resume",{

            method:"POST",

            body:formData

        })

        .then(response => response.json())

        .then(data => {

            alert(data.message)

        })

    })

}

/* ATS SCORE */

const atsBtn =
document.getElementById("atsBtn")

if(atsBtn){

    atsBtn.addEventListener("click", function(){

        const skills =
        document.getElementById("skills")
        .value
        .toLowerCase()

        let score = 40

        if(skills.includes("html")){

            score += 10

        }

        if(skills.includes("css")){

            score += 10

        }

        if(skills.includes("javascript")){

            score += 10

        }

        if(skills.includes("flask")){

            score += 15

        }

        if(skills.includes("sqlite")){

            score += 15

        }

        document.getElementById("atsScore")
        .innerHTML =
        "ATS Score: " + score + "%"

    })

}