import axios from "axios";
import * as cheerio from "cheerio";

export async function GET() {
  try {
    const sites = [
      { name: "currency", url: "https://alanchand.com/currencies-price" },
      { name: "gold", url: "https://alanchand.com/gold-price" },
    ];

    let globalUpdateText = null;
    const results = {};

    for (const site of sites) {
      try {
        const { data } = await axios.get(site.url, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          },
        });

        const $ = cheerio.load(data);

        let updateText = null;

        // Find update time for currency
        if (site.name === "currency") {
          $("p.text-center").each((i, el) => {
            const text = $(el).text().trim();
            if (text.includes("بروزرسانی") || text.includes("آخرین")) {
              const textFix = text.split(" : ")[1];
              updateText = textFix;
              globalUpdateText = textFix;
              return false;
            }
          });
        }

        // Use global update time for gold
        if (site.name === "gold") {
          updateText = globalUpdateText;
        }

        const tables = [];

        $("table").each((tableIdx, table) => {
          $(table)
            .find("tr")
            .each((rowIdx, row) => {
              const cells = {
                currency: null,
                buy: null,
                sell: null,
                change: null,
              };

              const tds = $(row).find("td");
              if (tds.length === 0) return;

              tds.each((cellIdx, cell) => {
                const text = $(cell).text().trim();
                if (cellIdx === 0) cells.currency = text;
                else if (cellIdx === 1) cells.buy = text;
                else if (cellIdx === 2) cells.sell = text;
                else if (cellIdx === 3) cells.change = text;
              });

              tables.push(cells);
            });
        });

        results[site.name] = {
          update: updateText,
          data: tables,
        };
      } catch (error) {
        console.error(`Error scraping ${site.name}:`, error.message);
        results[site.name] = {
          update: null,
          data: [],
          error: error.message,
        };
      }
    }

    return Response.json(results, {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    console.error("Scraping error:", error);

    return Response.json(
      { error: "Failed to scrape data" },
      {
        status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
}

export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
