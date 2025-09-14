import Head from "next/head";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

export default function Home() {
  return (
    <div>
      <Head>
        <title>ALX Listing App</title>
      </Head>
      <main className="p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome to ALX Listing App</h1>

        <Card
          title="Cozy Apartment"
          description="A beautiful apartment located in the city center."
          imageUrl="/assets/placeholder.jpg"
        />

        <div className="mt-4">
          <Button label="Book Now" onClick={() => alert("Booking initiated")} />
        </div>
      </main>
    </div>
  );
}
