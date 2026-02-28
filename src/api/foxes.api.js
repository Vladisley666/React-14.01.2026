import axios from 'axios';

export const fetchRandomFox = async () => {
    const response = await axios.get('https://randomfox.ca/floof/');
    return response.data;
};