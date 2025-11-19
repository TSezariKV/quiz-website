const container = document.querySelector('.container')
const warning = document.querySelector('.warning')
const warningDocument = document.querySelector('.warning-count')

let mouseOut = false
let warningActive = false
let warnings = Number(localStorage.getItem('warnings'))
let interval

if (Number.isNaN(warnings)) {
    warnings = 0
    localStorage.setItem('warnings', 0)
}

let name = prompt('sheiyvanet tqveni saxeli')

while(name == '') {
    name = prompt('sheiyvanet tqveni saxeli')
}

window.addEventListener("mouseout", (e) => {
    mouseOut = true
})


window.addEventListener("mouseover", (e) => {
    mouseOut = false
})

const blockContent = (value) => {
    container.style.display = value ? 'none' : 'flex'
    warning.style.display = value ? 'flex' : 'none'
}

interval = setInterval(() => {
    let innerWidth = window.innerWidth
    let outerWidth = window.outerWidth

    if(warnings >= 3) {
        clearInterval(interval)
        blockContent(true)

        let text = warnings >= 3 ? 'გაფრთხილება: ' + warnings + ' (ბოლო)' : 'გაფრთხილება: ' + warnings
        warningDocument.innerHTML = text
        
        return
    }

    if((innerWidth < outerWidth || mouseOut) && !warningActive) {
        if(warnings >= 2) {
            warnings = 3
            clearInterval(interval)
            blockContent(true)
        } else {
            blockContent(true)
            warningActive = true
            warnings++

            setTimeout(() => {
                warningActive = false
                blockContent(false)
            }, 5000)
        }

        localStorage.setItem('warnings', warnings)

        let text = warnings >= 3 ? 'გაფრთხილება: ' + warnings + ' (ბოლო)' : 'გაფრთხილება: ' + warnings
        warningDocument.innerHTML = text
    } else if(!warningActive) {
        blockContent(false)
    }
}, 100)