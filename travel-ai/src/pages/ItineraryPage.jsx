import { useState } from "react";
import { getItinerary } from "../services/api";

function ItineraryPage() {
    const [budget, setBudget] = useState("");
    const [preferences, setPreferences] = useState("");
    const [itinerary, setItinerary] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!budget || !preferences.trim()) return;

        setLoading(true);
        try {
            const result = await getItinerary(budget, preferences);
            setItinerary(result);
        } catch (error) {
            console.error("Error generating itinerary:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '32px 16px', textAlign: 'left' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#374151', marginBottom: '16px', textAlign: 'left' }}>
                Generate Your Trip Itinerary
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
                    <label htmlFor="budget" className="form-label">
                        Budget (₹)
                    </label>
                    <input
                        id="budget"
                        type="number"
                        placeholder="Enter your budget in rupees"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="preferences" className="form-label">
                        Preferences
                    </label>
                    <textarea
                        id="preferences"
                        placeholder="e.g., cultural sites, adventure activities, local cuisine, relaxation..."
                        value={preferences}
                        onChange={(e) => setPreferences(e.target.value)}
                        rows="4"
                        className="form-input form-textarea"
                    />
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={loading || !budget || !preferences.trim()}
                    className="btn btn-success"
                    style={{ width: '100%' }}
                >
                    {loading ? "Generating..." : "Generate Itinerary"}
                </button>
            </div>

            {itinerary && (
                <div className="card" style={{ width: '60%' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
                        Your Personalized Trip Plan
                    </h2>
                    <div>
                        {Object.entries(itinerary).map(([day, activity]) => (
                            <div
                                key={day}
                                className="result-item"
                                style={{
                                    borderLeft: '4px solid #10b981',
                                    backgroundColor: '#ecfdf5'
                                }}
                            >
                                <h3 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#374151' }}>
                                    {day.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                </h3>
                                <p style={{ color: '#4b5563' }}>{activity}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ItineraryPage;
