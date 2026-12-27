import type { Metadata } from "next";
import { Prose } from "@goozz-ui/ui";

export const metadata: Metadata = { title: "Journal · Fern Hollow Pottery" };

export default function Journal() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:pt-16">
      <Prose>
        <h1>The first firing of spring</h1>
        <p>The kiln sat cold all winter. We loaded it on a wet morning, shelf by shelf, with the small cups at the front where we could not forget them.</p>
        <h2>What went in</h2>
        <ul>
          <li>Cups from the beginners' class, some a little lopsided and all the better for it.</li>
          <li>Three wide bowls for the neighbour's soup nights.</li>
          <li>One jar with a lid that fits, at last.</li>
        </ul>
        <h2>What came out</h2>
        <p>Most of it survived. The ash glaze ran further than we meant it to, and left a green pool in the bottom of every bowl.</p>
        <blockquote>
          <p>I keep the wonky one on my desk. It holds the pencils and nothing else would.</p>
          <footer>Sample quote</footer>
        </blockquote>
        <table>
          <thead><tr><th scope="col">Glaze</th><th scope="col">Colour</th><th scope="col">Food safe</th></tr></thead>
          <tbody>
            <tr><td>Ash</td><td>Moss green</td><td>Yes</td></tr>
            <tr><td>Oat</td><td>Warm white</td><td>Yes</td></tr>
            <tr><td>Iron</td><td>Rust brown</td><td>Outside only</td></tr>
          </tbody>
        </table>
      </Prose>
    </main>
  );
}
