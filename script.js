// Llamar a la API de ExchangeRate y convertir a PYG, ARS y BRL

async function convertir() {
    const monto = document.getElementById("monto").value;
    const resultado = document.getElementById("resultado");

    if (!monto || monto <= 0) {
        resultado.textContent = "Por favor ingrese un monto válido.";
        return;
    }

    const API_KEY = "866862b0f2ff818d6d8bdfd8"; 
    const url = "https://v6.exchangerate-api.com/v6/866862b0f2ff818d6d8bdfd8/latest/USD";

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.result !== "success") {
            resultado.textContent = "Error al obtener datos de la API.";
            return;
        }

        const tasaPYG = data.conversion_rates.PYG;
        const tasaARS = data.conversion_rates.ARS;
        const tasaBRL = data.conversion_rates.BRL;

        const valorPYG = monto * tasaPYG;
        const valorARS = monto * tasaARS;
        const valorBRL = monto * tasaBRL;

        resultado.innerHTML = `
            <p><strong>USD ${monto}</strong> equivale a:</p>
            <ul>
                <li><strong>Guaraníes (PYG):</strong> ${valorPYG.toLocaleString()}</li>
                <li><strong>Peso Argentino (ARS):</strong> ${valorARS.toLocaleString()}</li>
                <li><strong>Real Brasileño (BRL):</strong> ${valorBRL.toLocaleString()}</li>
            </ul>
        `;

    } catch (error) {
        resultado.textContent = "Error al conectar con el servidor.";
    }
}
