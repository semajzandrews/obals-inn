export default function NotFound() {
  return (
    <main className="wood relative flex flex-col items-center justify-center px-5 text-center" style={{ minHeight: "100svh" }}>
      <p className="stamp">Wrong door</p>
      <h1 className="display mt-5 text-[clamp(2rem,6vw,3.4rem)]">
        That page isn&rsquo;t on the wall.
      </h1>
      <p className="mt-4 max-w-md text-[rgba(244,236,221,0.85)]">
        The bar&rsquo;s still here though. Come back to the corner.
      </p>
      <a href="/" className="btn-brass mt-8">
        Back to Obal&rsquo;s Inn
      </a>
    </main>
  );
}
