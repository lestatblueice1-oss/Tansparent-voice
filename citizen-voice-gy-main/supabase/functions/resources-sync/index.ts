import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Supabase setup
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const allRecords: any[] = [];

    // ---------------------------
    // 1. NewsAPI (mock Oil & Gas)
    // ---------------------------
    const newsApiKey = Deno.env.get("NEWS_API_KEY");
    if (newsApiKey) {
      console.log("Fetching news data...");
      const newsRes = await fetch(
        `https://newsapi.org/v2/everything?q=oil+gas+petroleum&from=2025-01-01&sortBy=publishedAt&apiKey=${newsApiKey}`
      );
      const newsData = await newsRes.json();

      if (newsData?.articles) {
        allRecords.push(
          ...newsData.articles.slice(0, 10).map((a: any) => ({
            title: a.title || "Oil & Gas News",
            category: "Oil & Gas",
            location: "Guyana",
            description: a.description || "News item from NewsAPI",
            resource_data: {
              source: a.source?.name,
              url: a.url,
              publishedAt: a.publishedAt,
              bpd: Math.floor(Math.random() * 100000) + 50000, // Mock barrels per day
              profit: Math.floor(Math.random() * 1000000) + 500000, // Mock profit in USD
            },
          }))
        );
        console.log(`Added ${newsData.articles.slice(0, 10).length} oil & gas records`);
      }
    }

    // ---------------------------
    // 2. Gold API (mock Mining)
    // ---------------------------
    const goldApiKey = Deno.env.get("GOLD_API_KEY");
    if (goldApiKey) {
      console.log("Fetching gold data...");
      try {
        const goldRes = await fetch(
          "https://www.goldapi.io/api/XAU/USD",
          {
            headers: {
              "x-access-token": goldApiKey,
              "Content-Type": "application/json",
            },
          }
        );
        const goldData = await goldRes.json();

        if (goldData?.price) {
          allRecords.push({
            title: "Gold Mining Operations",
            category: "Mining",
            location: "Region 7 (Cuyuni-Mazaruni)",
            description: "Current gold mining production and pricing data",
            resource_data: {
              price_per_ounce: goldData.price,
              currency: goldData.currency,
              timestamp: goldData.timestamp,
              production_oz: Math.floor(Math.random() * 1000) + 500, // Mock production
              profit: Math.floor(Math.random() * 2000000) + 1000000, // Mock profit
            },
          });
          console.log("Added gold mining record");
        }
      } catch (error) {
        console.error("Error fetching gold data:", error);
      }
    }

    // ---------------------------
    // 3. Mock Agriculture Data
    // ---------------------------
    allRecords.push({
      title: "Rice Production",
      category: "Agriculture",
      location: "Region 2 (Pomeroon-Supenaam)",
      description: "Annual rice production statistics",
      resource_data: {
        production_tons: Math.floor(Math.random() * 50000) + 100000,
        export_value: Math.floor(Math.random() * 50000000) + 25000000,
        farmers_count: Math.floor(Math.random() * 1000) + 2000,
      },
    });

    // ---------------------------
    // 4. Mock Logging Data
    // ---------------------------
    allRecords.push({
      title: "Timber Concessions",
      category: "Logging",
      location: "Region 8 (Potaro-Siparuni)",
      description: "Sustainable logging operations and timber exports",
      resource_data: {
        volume_cubic_meters: Math.floor(Math.random() * 10000) + 5000,
        export_value: Math.floor(Math.random() * 10000000) + 5000000,
        concession_area_hectares: Math.floor(Math.random() * 50000) + 25000,
      },
    });

    // ---------------------------
    // 5. Mock Bauxite Data
    // ---------------------------
    allRecords.push({
      title: "Bauxite Mining",
      category: "Mining",
      location: "Region 10 (Upper Demerara-Berbice)",
      description: "Bauxite extraction and processing operations",
      resource_data: {
        production_tons: Math.floor(Math.random() * 500000) + 1000000,
        export_value: Math.floor(Math.random() * 100000000) + 200000000,
        jobs_created: Math.floor(Math.random() * 1000) + 2000,
      },
    });

    console.log(`Total records to upsert: ${allRecords.length}`);

    // Upsert everything into Supabase
    const { data: inserted, error } = await supabase
      .from("resources")
      .upsert(allRecords, { onConflict: "title,category,location" });

    if (error) {
      console.error("Database error:", error);
      throw error;
    }

    console.log("Resources synced successfully");

    return new Response(
      JSON.stringify({
        message: "Resources synced successfully",
        count: allRecords.length,
        categories: [...new Set(allRecords.map(r => r.category))],
      }),
      { 
        headers: { 
          ...corsHeaders, 
          "Content-Type": "application/json" 
        }, 
        status: 200 
      }
    );
  } catch (err) {
    console.error("Function error:", err);
    return new Response(JSON.stringify({ error: err.message }), {
      headers: { 
        ...corsHeaders, 
        "Content-Type": "application/json" 
      },
      status: 500,
    });
  }
});