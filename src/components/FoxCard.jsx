const FoxCard = ({ image }) => {
    return (
        <div style={{
            margin: '20px auto',
            padding: '20px',
            border: '2px solid #ff6b6b',
            borderRadius: '12px',
            maxWidth: '600px',
            textAlign: 'center',
            backgroundColor: '#fff5f5'
        }}>
            <h2 style={{ color: '#aa3434', marginBottom: '20px' }}>
                🦊 Випадкова лисичка
            </h2>
            {image && (
                <img
                    src={image}
                    alt="Random fox"
                    style={{
                        maxWidth: '100%',
                        maxHeight: '400px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                    }}
                />
            )}
        </div>
    );
};

export default FoxCard;