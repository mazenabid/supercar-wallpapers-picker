import { carsData } from '/data.js'

const carReveal = document.getElementById('car-reveal')

document.addEventListener('submit', revealCar)

function revealCar(e) {
    e.preventDefault()

    const selectedCar = document.getElementById('supercars').value

    const carObject = carsData.find(
        car => car.tags === selectedCar
    )

    carReveal.innerHTML = `
        <img
            class="car-image"
            src="./images/${carObject.image}"
            alt="${carObject.alt}"
        >
    `
}