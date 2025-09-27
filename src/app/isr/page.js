import { getData } from "../../lib/api";

export const revalidate = 10;

export default async function ISRPage() {
  const data = await getData();

  return (
    <div>
      <h1>Incremental Static Regeneration (ISR)</h1>
      <p>
        <strong>Title:</strong> {data.title}
      </p>
      <p>
        <strong>Body:</strong> {data.body}
      </p>
      <p>
        <em>(This page regenerates every 10 seconds)</em>
      </p>
    </div>
  );
}
