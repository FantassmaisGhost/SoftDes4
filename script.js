document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("country-input");
    const button = document.getElementById("search-btn");
    const countryInfo = document.getElementById("country-info");
    const borderingCountries = document.getElementById("bordering-countries");
    const spinner = document.getElementById("loading-spinner");
    const errorMessage = document.getElementById("error-message");

    spinner.classList.add("hidden");
    errorMessage.classList.add("hidden");

    async function searchCountry(countryName) {

        if (!countryName.trim()) {
            showError("Please enter a country name.");
            return;
        }

        try {
            spinner.classList.remove("hidden");
            errorMessage.classList.add("hidden");
            countryInfo.innerHTML = "";
            borderingCountries.innerHTML = "";

            // REQUIRED API FETCH
            const response = await fetch(
                `https://restcountries.com/v3.1/name/${countryName}`
            );

            if (!response.ok) {
                throw new Error("Country not found.");
            }

            const data = await response.json();
            const country = data[0];
            countryInfo.innerHTML = `
                <h2>${country.name.common}</h2>
                <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
                <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                <p><strong>Region:</strong> ${country.region}</p>
                <img src="${country.flags.svg}" alt="${country.name.common} flag">
            `;


            if (country.borders && country.borders.length > 0) {

                borderingCountries.innerHTML = "<h3>Bordering Countries:</h3>";

                for (let code of country.borders) {

                    const borderResponse = await fetch(
                        `https://restcountries.com/v3.1/alpha/${code}`
                    );

                    if (!borderResponse.ok) continue;

                    const borderData = await borderResponse.json();
                    const borderCountry = borderData[0];

                    borderingCountries.innerHTML += `
                        <section>
                            <p>${borderCountry.name.common}</p>
                            <img src="${borderCountry.flags.svg}" width="50">
                        </section>
                    `;
                }

            } else {
                borderingCountries.innerHTML = "<p>No bordering countries.</p>";
            }

        } catch (error) {
            showError(error.message);
        } finally {
            spinner.classList.add("hidden");
        }
    }
    button.addEventListener("click", () => {
        searchCountry(input.value);
    });

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            searchCountry(input.value);
        }
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove("hidden");
    }

});