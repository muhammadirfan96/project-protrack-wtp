import AutoScrollImages from "../components/AutoScrollImage.jsx";

const wtpImages = ["/wtp_1.jpeg", "/wtp_2.jpeg", "/wtp_3.jpeg"];

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-teal-50">
      {/* ===== HERO SECTION ===== */}
      <section className="mx-auto max-w-6xl px-8 py-20 text-center">
        <h1 className="text-4xl font-bold text-slate-800">PRO-TRACK</h1>
        <p className="mt-4 text-lg text-slate-600">
          Sistem Monitoring Tugas Operasional Harian dan Tracking Peralatan
          <br />
          <span className="font-semibold text-teal-600">
            Water Treatment Plant (WTP)
          </span>
        </p>
      </section>

      {/* ===== WTP SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Aktivitas Water Treatment Plant
          </h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Rangkaian kegiatan pengolahan air meliputi pretreatment,
            demineralisasi, dan pengendalian kualitas air untuk menjamin
            keandalan sistem boiler serta kontinuitas operasi pembangkit.
          </p>

          <div className="relative mt-8 overflow-hidden">
            <AutoScrollImages
              images={wtpImages}
              speed={0.25}
              direction="right"
            />
          </div>
        </div>
      </section>

      {/* ===== ACTION BUTTON ===== */}
      <section className="py-12">
        <div className="flex justify-center">
          <button
            className="rounded-full bg-teal-600 px-10 py-3 text-white shadow-lg transition hover:bg-teal-700"
            onClick={() =>
              (window.location.href =
                "https://housekeeping-wtp.webpunagaya.com")
            }
          >
            Masuk ke Daily Task Monitoring WTP
          </button>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} PRO-TRACK • Monitoring Operasional WTP
      </footer>
    </div>
  );
};

export default Home;
