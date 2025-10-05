export async function searchBids(query, topK ) {
  const url = "https://csb1147--semantic-search-fastapi-app.modal.run/search";
  
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "your-secret-key-123-jsr"
    },
    body: JSON.stringify({
      query: query,
      top_k: topK
    })
  };

  try {
    const response = await fetch(url, requestOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();

    const ans = [];


    for (let i = 0; i < data["results"].length; i++) {
      const item = data["results"][i]["document"];
      ans.push(JSON.parse(item));
    }

    console.log("Search results:", ans);
    return {"answer":ans};
  } catch (error) {
    console.error("Error fetching search results:", error);
    throw error;
  }
}



