const form = document.getElementById('currency-form');
const input = document.getElementById('currency');
const result = document.getElementById('result');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    
    const currency = input.value.trim().toUpperCase();
    result.textContent = 'Loading...';

    try {
        const response = await fetch('https://api.frankfurter.dev/v2/rates?base=DZD');
        
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const rates = await response.json();
        const match = rates.find(item => item.quote === currency);

        if (match !== undefined) {
            result.textContent = `1 DZD = ${match.rate.toFixed(3)} ${currency}`;
        } else {
            result.textContent = `Invalid currency code: ${currency}`;
        }
    } catch (error) {
        console.error('Fetch failed:', error);
        result.textContent = 'Could not load exchange rates. Please try again.';
    }
});
