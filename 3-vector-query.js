import { MongoClient } from 'mongodb';
import { getEmbedding } from './get-embeddings.js';

const client = new MongoClient(process.env.MONGODB_URI);

async function searchBids(query) {
    try {
        await client.connect();

        const database = client.db("gem_procurement_db");
        const collection = database.collection("bid_embeddings");

        const queryEmbedding = await getEmbedding(query);
        
        const vectorSearchStage = {
            index: "bid_vector_index",
            queryVector: queryEmbedding,
            path: "embedding",
            numCandidates: 100,
            limit: 10
        };
  

        const pipeline = [
            {
                $vectorSearch: vectorSearchStage
            },
            {
                $project: {
                    _id: 0,
                    bid_id: 1,
                    bid_number: 1,
                    category: 1,
                    ministry: 1,
                    department: 1,
                    quantity: 1,
                    start_date: 1,
                    end_date: 1,
                    is_high_value: 1,
                    bid_status: 1,
                    text_representation: 1,
                    b_cat_id: 1,
                    final_start_date_sort: 1,
                    final_end_date_sort: 1,
                    score: {
                        $meta: "vectorSearchScore"
                    }
                }
            }
        ];

        const result = collection.aggregate(pipeline);
        const results = [];
        
        for await (const doc of result) {
            results.push(doc);
        }
        
        return results;
    } finally {
        await client.close();
    }
}



export  default searchBids;

console.log(await searchBids("oil and lotions WHICH HAVE VERY LARGE ending date"));
