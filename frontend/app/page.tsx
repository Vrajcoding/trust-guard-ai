

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <p className="text-sm text-cyan-400 font-semibold mb-4">
          TrustGuard AI
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Detect Scam Messages Before They Harm You
        </h1>

        <p className="text-slate-300 text-lg mb-8">
          AI-powered scam detection for fake UPI messages, phishing links,
          fraud calls, loan scams, and suspicious WhatsApp messages.
        </p>

        <button className="bg-cyan-500 text-slate-950 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400">
          Analyze Scam Message
        </button>
      </div>
    </main>
  );
}
