import CurrencyGoldTable from "@/components/CurrencyGoldTable";

export default async function HomePage() {
  const url =
    process.env.NODE_ENV == "development"
      ? "http://localhost:3000"
      : process.env.NEXT_PUBLIC_MAIN_URL;
  const response = await fetch(`${url}/api/rates`, {
    next: {
      revalidate: 300,
      tags: ["rates"],
    },
  });
  const data = await response.json();

  return (
    <div className="min-h-screen w-full  p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <CurrencyGoldTable data={data} />
        </div>
      </div>
    </div>
  );
}
