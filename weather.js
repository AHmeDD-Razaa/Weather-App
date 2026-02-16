const button = document.getElementById("getWeather")
const city = document.getElementById("city")
const cityName = document.getElementById("city-name")
const cityTime = document.getElementById("city-time")
const cityTemp = document.getElementById("city-temp")


async function getWeather(city) {
    if (city) {
        const url = `http://api.weatherapi.com/v1/current.json?key=3954985348a24fadb41124514260402&q=${city}&aqi=yes`
        const promise = await fetch(url)
        return await promise.json()
    }


}
button.addEventListener('click', async () => {
    const value = city.value
    const result = await getWeather(value)
    cityName.innerText = `${result.location.name}, ${result.location.region}- ${result.location.country}`
    cityTime.innerText = result.location.localtime
    cityTemp.innerText = `${result.current.temp_c} °C`
})
