export default function Rickrolled() {
  return (
    <main className="portfolio-page flex min-h-[65vh] items-center justify-center">
      <div className="portfolio-surface portfolio-content w-full max-w-3xl p-5 text-center space-y-4 sm:p-8">
        <h1 className="portfolio-heading">You&apos;ve been RICKROLLED!</h1>
        <p className="text-lg">Lesson: Don&apos;t click random links. They can get you hacked or RICKROLLED!!!!</p>
        <div className="aspect-video w-full max-w-xl mx-auto overflow-hidden rounded-2xl">
          <iframe
            width="864"
            height="486"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
            title="Rick Astley - Never Gonna Give You Up (Official Video) (4K Remaster)"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </main>
  );
}
