// For now, mock results (later will be backend calls)

export async function getPlaces(prompt) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerPrompt = prompt.toLowerCase();

    // Example: returning place names in categories
    if (lowerPrompt.includes("beach") || lowerPrompt.includes("sea") || lowerPrompt.includes("coast")) {
        return [
            "Goa - Beautiful beaches and vibrant nightlife",
            "Pondicherry - French colonial charm with serene beaches",
            "Andaman Islands - Pristine waters and coral reefs",
            "Kerala Backwaters - Peaceful lagoons and houseboats",
            "Kovalam - Iconic lighthouse beach"
        ];
    } else if (lowerPrompt.includes("mountain") || lowerPrompt.includes("hill") || lowerPrompt.includes("trek")) {
        return [
            "Manali - Snow-capped peaks and adventure sports",
            "Shimla - Colonial architecture and cool climate",
            "Darjeeling - Tea gardens and Himalayan views",
            "Rishikesh - Spiritual center and river rafting",
            "Mussoorie - Queen of Hills with scenic beauty"
        ];
    } else if (lowerPrompt.includes("culture") || lowerPrompt.includes("history") || lowerPrompt.includes("heritage")) {
        return [
            "Rajasthan - Royal palaces and desert culture",
            "Agra - Taj Mahal and Mughal architecture",
            "Varanasi - Ancient spiritual city on Ganges",
            "Hampi - UNESCO World Heritage ruins",
            "Khajuraho - Exquisite temple sculptures"
        ];
    } else if (lowerPrompt.includes("budget") || lowerPrompt.includes("cheap") || lowerPrompt.includes("affordable")) {
        return [
            "Rishikesh - Budget-friendly spiritual retreat",
            "Pushkar - Affordable desert town experience",
            "McLeod Ganj - Budget mountain destination",
            "Vashisht - Hot springs and budget stays",
            "Kasol - Backpacker paradise in mountains"
        ];
    } else {
        return [
            "Delhi - Capital city with rich history",
            "Jaipur - Pink city with royal heritage",
            "Mumbai - Financial capital and Bollywood",
            "Bangalore - Garden city and tech hub",
            "Chennai - Cultural capital of South India"
        ];
    }
}

export async function getItinerary(budget, preferences) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const budgetNum = parseInt(budget);
    const isLowBudget = budgetNum < 20000;
    const isMediumBudget = budgetNum >= 20000 && budgetNum < 50000;
    const isHighBudget = budgetNum >= 50000;

    if (isLowBudget) {
        return {
            day1: "Arrive in Jaipur, check into budget hotel, explore local markets and street food",
            day2: "Visit Amber Fort (discounted entry), enjoy sunset at Nahargarh Fort",
            day3: "City Palace tour, traditional Rajasthani lunch, evening cultural show"
        };
    } else if (isMediumBudget) {
        return {
            day1: "Luxury hotel check-in in Jaipur, welcome dinner with Rajasthani cuisine",
            day2: "Private guided tour of Amber Fort, elephant ride, visit Jal Mahal",
            day3: "City Palace and Jantar Mantar, shopping at Johari Bazaar",
            day4: "Day trip to Pushkar, camel safari in Thar Desert"
        };
    } else {
        return {
            day1: "Premium resort check-in, spa treatment, fine dining experience",
            day2: "Private helicopter tour of Amber Fort, luxury shopping experience",
            day3: "Exclusive palace dinner, private cultural performance",
            day4: "Private jet to Udaipur, lake palace visit",
            day5: "Luxury desert camp experience with gourmet meals"
        };
    }
}
