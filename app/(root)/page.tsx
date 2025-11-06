// import Image from "next/image";
import Searchform from "@/components/SearchForm";
import StartupCard from "@/components/StartupCard";
import { StartupCardType } from "../types";

export default async function Home({ searchParams }: { searchParams: Promise<{ query?: string }> }) {
  const query = (await searchParams).query;

  const posts : StartupCardType[] = [{
    title: "Startup One",
    description: "This is the first startup.",
    imageUrl: "data:image/jpeg;base64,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",
    author: { _id: 1, name: "Alice" },
    views: 150,
    votes: 45,
    category: "Tech",
    createdAt: new Date().toISOString()
  }]

  return (
    <>
      <section className="pink_container">
        <h1 className="heading">
          Pitch your start ups <br /> Connect with Enterprenuers
        </h1>
        <p className="sub-heading !max-w-3xl">
          Sumbit Ideas, Vote on pitches, and Get Noticed in Virtual
          Competitions.
        </p>
        <Searchform query={query} />
      </section>

      <section className="section_container">
        {/* Future content can go here */}
        <p className="text-30-semibold">
          {query ? `Search results for ${query}` : `All startups`}
        </p>

        <ul className="mt-7 card_grid">
          {posts?.length > 0 ? (
            posts.map((post: StartupCardType) => (
              <StartupCard key={post.author._id} post={post} />
            ))
          ) : (
            <p className="text-18-regular"> No startups found </p>
          )}
        </ul>

      </section>
    </>
  );
}
