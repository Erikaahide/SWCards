const main = document.getElementsByTagName("main").item(0);
const API_URL = "https://akabab.github.io/starwars-api/api/";
const FALLBACK_IMG = "./assets/SWFavicon.png";

async function getStarWarsData(endpoint) {
    const options = { 
        method: "GET",
    };
    try {
        const response = await fetch(API_URL + endpoint, options);

        if (response.status === 404) {
            throw new Error("El archivo JSON no existe (404)");
        }

        if (response.status >= 500) {
            throw new Error("Error de servidor (500+)");
        }

        if (!response.ok) {
            throw new Error("Fallo en la petición");
        }

        const res = await response.json();
        createCards(res);
        return res;

    } catch (error) {
        console.error("Error detallado:", error);
        main.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
        return null;
    }
}

function handleImageFit(img) {
    const ratio = img.naturalWidth / img.naturalHeight;

    if (ratio < 0.67) {
        img.classList.add("img-contain");
    } else {
        img.classList.add("img-cover");
    }
}

function getAffiliation(char) {
    if (!char.affiliations) return "UNKNOWN";

    const affiliations = char.affiliations.join(" ").toLowerCase();

    if (affiliations.includes("sith")) return "SITH";
    if (affiliations.includes("jedi")) return "JEDI";
    if (affiliations.includes("rebel")) return "REBEL";

    return "OTHER";
}

function createCards(characters) {
    characters.forEach((char) => {
        const imgPath = char.image || FALLBACK_IMG;
        const affiliation = getAffiliation(char);

        const card = `
          <div class="card ${affiliation.toLowerCase()}">

            <div>
              <h2 class="card-title">${char.name.toUpperCase()}</h2>
            </div>

            <div class="card-image">
             <img 
                    src="${imgPath}" 
                    onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" 
                    alt="${char.name}"
                >
            </div>

            <div class="card-body">

              <div class="card-row">
                <span class="label">AFFILIATION</span>
                <span class="value">${affiliation}</span>
              </div>

              <div class="card-row">
                <span class="label">HEIGHT</span>
                <span class="value">${char.height || "N/A"}</span>
              </div>

              <div class="card-row">
                <span class="label">MASS</span>
                <span class="value">${char.mass || "N/A"}</span>
              </div>

              <div class="card-row">
                <span class="label">GENDER</span>
                <span class="value">${char.gender || "N/A"}</span>
              </div>
            </div>
          </div>
        `;
        main.insertAdjacentHTML("beforeend", card);
    });
}
getStarWarsData("all.json");
