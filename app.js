const lengthTxt = document.getElementById("length-txt")
const massTxt = document.getElementById("mass-txt")
const volumeTxt = document.getElementById("volume-txt")
const convertBtn = document.getElementById("convert-btn")
const input = document.getElementById('input')
 

const metersToFeet = 3.28084
const feetToMeters = 0.3048
const kilogramsToPounds = 2.20462
const poundsToKilograms = 0.453592
const litersToGallons = 0.264172
const gallonsToLiters = 3.78541





// add event listener to button, when clicked add template string to dom paragraph
convertBtn.addEventListener('click', function() {

    const inputVal = Number(input.value)

    if (isNaN(inputVal)) {
        alert(`Please enter a valid number.`)
        return
    }

    if(input.value.trim() === '') {
        alert(`Please enter a valid number.`)
        return
    }

    const feet = (inputVal * metersToFeet).toFixed(3)
    const meters = (inputVal * feetToMeters).toFixed(3)
    const liters = (inputVal * gallonsToLiters).toFixed(3)
    const gallons = (inputVal * litersToGallons).toFixed(3)
    const kilos = (inputVal * poundsToKilograms).toFixed(3)
    const pounds = (inputVal * kilogramsToPounds).toFixed(3)

    lengthTxt.textContent = `${inputVal} meters = ${feet} feet |  ${inputVal} feet = ${meters} meters`

    volumeTxt.textContent = `${inputVal} liters = ${gallons} gallons | ${inputVal} gallons = ${liters} liters`

    massTxt.textContent = `${inputVal} kilos = ${pounds} pounds | ${inputVal} pounds = ${kilos} kilos`


})

 
 