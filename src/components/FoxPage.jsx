import { useFox } from '../hooks/useFox';
import FoxCard from './FoxCard';

const FoxPage = () => {
    const { foxUrl, isLoading, error, sortOrder, setSortOrder, refetch } = useFox();

    const handleNextFox = () => {
        refetch();
    };

    const toggleSortOrder = () => {
        setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    };

    if (isLoading) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>🔄 Завантаження...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>
                <h2>❌ Помилка</h2>
                <p>{error}</p>
                <button
                    onClick={handleNextFox}
                    style={{
                        padding: '10px 20px',
                        marginTop: '20px',
                        backgroundColor: '#ff6b6b',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Спробувати знову
                </button>
            </div>
        );
    }

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={toggleSortOrder}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginRight: '10px'
                    }}
                >
                    Сортувати: {sortOrder === 'asc' ? '⬆️ за зростанням' : '⬇️ за спаданням'}
                </button>
                <p>Поточний порядок: {sortOrder}</p>
            </div>

            <FoxCard image={foxUrl} />

            <button
                onClick={handleNextFox}
                style={{
                    padding: '12px 30px',
                    fontSize: '18px',
                    backgroundColor: '#ff6b6b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    marginTop: '20px',
                    transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
                🔄 Наступна лисичка
            </button>
        </div>
    );
};

export default FoxPage;