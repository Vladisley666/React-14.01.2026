export const fetchRandomFox = async () => {
    const response = await fetch('https://randomfox.ca/floof/');
    if (!response.ok) {
        throw new Error(`Помилка завантаження: ${response.status}`);
    }
    const data = await response.json();
    return data;
};