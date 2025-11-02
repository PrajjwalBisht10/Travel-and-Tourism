import { useState } from "react";
import { getPlaces } from "../services/api";

function HomePage() {
    const [prompt, setPrompt] = useState("");
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!prompt.trim()) return;

        setLoading(true);
        try {
            const result = await getPlaces(prompt);
            setPlaces(result);
        } catch (error) {
            console.error("Error fetching places:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div style={{ padding: '32px 16px', textAlign: 'left' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#374151', marginBottom: '16px', textAlign: 'left' }}>
                Find Your Perfect Travel Destination
            </h1>
            <p style={{
                color: '#6b7280',
                marginBottom: '32px',
                fontSize: '14px',
                maxWidth: '60%',
                lineHeight: '1.6',
                textAlign: 'left'
            }}>
                Tell us about the kind of trip you're dreaming of—whether it's a relaxing
                beach escape, a cultural city tour, or an adventurous mountain trek—and our
                AI will suggest the best places that match your preferences, budget, and style.
                <a href="#" style={{ textDecoration: 'underline', color: '#3b82f6', marginLeft: '4px' }}>Learn more</a>
            </p>

            <div className="card" style={{ width: '60%' }}>
                <div className="form-group">
                    <label className="form-label">
                        Destination Search
                    </label>
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="e.g., beach vacation, mountain adventure, budget backpacking..."
                        className="form-input"
                    />
                </div>

                <button
                    onClick={handleSearch}
                    disabled={loading || !prompt.trim()}
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                >
                    {loading ? "Searching..." : "Search Places"}
                </button>
            </div>

            {places.length > 0 && (
                <div className="card" style={{ width: '50%' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
                        Recommended Destinations
                    </h2>
                    <div>
                        {places.map((place, idx) => (
                            <div
                                key={idx}
                                className="result-item"
                                style={{
                                    borderLeft: '4px solid #3b82f6',
                                    backgroundColor: '#eff6ff'
                                }}
                            >
                                <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#374151' }}>
                                    {place}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default HomePage;
