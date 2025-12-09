import CurrencyGoldTable from "@/components/CurrencyGoldTable";

export const revalidation = 300;
export default async function HomePage() {
  /*   const response = await fetch("http://localhost:3000/api/rates", {
    next: {
      revalidate: 300,
      tags: ["rates"],
    },
  });
  const data = await response.json(); */

  return (
    <div className="min-h-screen w-full  p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <CurrencyGoldTable data={[]} />
        </div>
      </div>
    </div>
  );
}
