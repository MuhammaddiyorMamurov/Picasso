//Global Rvaariable
const canvas = document.querySelector('canvas'),
toolBtns = document.querySelectorAll(".tool"),
fillColor = document.querySelector("#fill-color"),
sizeSlider = document.querySelector("#size-slider"),
colorBtns = document.querySelectorAll(".colors .option"),
colorPicker = document.querySelector("#color-picker"),
clearCanvas = document.querySelector(".clear-canvas"),
saveImgBtn = document.querySelector('.save-image')


// Variable
let ctx = canvas.getContext("2d"),
isDrawing = false,
brushWidth = 5,
selectedTool = "brush",
prevMouseX,
prevMouseY,
snapShot,
selectedColor = "#000"


// Background

const setBack = ()=>{
    ctx.fillStyle = "#fff"
    ctx.fillRect(0,0, canvas.width, canvas.height)
    ctx.fillStyle = selectedColor
}

// set Canvas width and height
window.addEventListener("load", ()=>{
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    setBack()
})


// start drawing
const startDraw = e =>{
    isDrawing = true;
    prevMouseX = e.offsetX;
    prevMouseY = e.offsetY;
    ctx.beginPath();
    ctx.lineWidth = brushWidth;
    ctx.strokeStyle = selectedColor;
    ctx.fillStyle = selectedColor
    snapShot = ctx.getImageData(0, 0, canvas.width, canvas.height);
  };
  

//dra rectangle
const drawRec = e =>{
    fillColor.checked ?  ctx.fillRect(e.offsetX, e.offsetY, prevMouseX-e.offsetX, prevMouseY-e.offsetY) : ctx.strokeRect(e.offsetX, e.offsetY, prevMouseX-e.offsetX, prevMouseY-e.offsetY)

}
// draw circle
const drawCircle = e =>{
    ctx.beginPath()
    const radius = Math.sqrt(Math.pow(prevMouseX - e.offsetX,2)) + Math.pow(prevMouseY - e.offsetY, 2)

    ctx.arc(prevMouseX, prevMouseY, radius, 0, 2 * Math.PI)
    fillColor.checked ? ctx.fill() : ctx.stroke()
}
// draw triangle
const drawTriangle = e =>{
   ctx.beginPath() 
   ctx.moveTo(prevMouseX,prevMouseY)
   ctx.lineTo(e.offsetX, e.offsetY)
   ctx.lineTo(prevMouseX * 2 - e.offsetX, e.offsetY)
   ctx.closePath()
   fillColor.checked ? ctx.fill() : ctx.stroke()
}

//drawing
const drawing= e =>{
    if(!isDrawing) return
    ctx.putImageData(snapShot,0,0)

    
    switch(selectedTool){
        case "brush":
       ctx.lineTo(e.offsetX, e.offsetY)
        ctx.stroke()
        break
    case "rectangle":
     drawRec(e)
     break
        case "circle":
     drawCircle(e)       
     break
        case "triangle":
            drawTriangle(e)
     break
        case "eraser":
            ctx.strokeStyle = '#fff'
            ctx.lineTo(e.offsetX, e.offsetY)
            ctx.stroke() 
     break  
     default:
        break      
    }
    
}

// Tools btn and set to variables selected tool
toolBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{
        document.querySelector(".options .active").classList.remove("active")
        btn.classList.add("active")
        selectedTool = btn.id
        console.log(btn.id)
    })
})

// change size
sizeSlider.addEventListener("change", ()=> brushWidth = sizeSlider.value)

// set color shapes
colorBtns.forEach(btn =>{
    btn.addEventListener("click", e =>{
        document.querySelector(".options .selected").classList.remove("selected")
        btn.classList.add("selected")
        const bgColor = window.getComputedStyle(btn).getPropertyValue("background-color")
        selectedColor = bgColor
    })
})

// set color from picker
colorPicker.addEventListener("change", ()=>{
    colorPicker.parentElement.style.background = colorPicker.value
    colorPicker.parentElement.click()
})

//clear canvas 
clearCanvas.addEventListener("click", ()=>{
    ctx.clearRect(0,0,canvas.width, canvas.height)
    setBack()
})

// save img 
  saveImgBtn.addEventListener("click", ()=>{
    const link = document.createElement("a")
    link.download = `Muhammaddiyor-paint${Date.now()}.jpg`
    link.href = canvas.toDataURL()
    link.click()
})

// stop drawing
const stopDrawing = ()=>{
    isDrawing = false
}

canvas.addEventListener("mousedown", startDraw)
canvas.addEventListener("mousemove", drawing)
canvas.addEventListener("mouseup",stopDrawing)