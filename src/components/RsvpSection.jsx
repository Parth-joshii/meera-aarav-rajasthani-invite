import { useState } from "react";
import { MarigoldFlower, SectionHeader } from "./RajasthaniMotifs";

const GUEST_OPTIONS = ["1", "2", "3", "4", "5+"];
const FIELD_CLASS =
  "mt-2 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-xl text-foreground";

export function RsvpSection() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [submittedName, setSubmittedName] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed) {
      setSubmittedName(trimmed);
    }
  };

  return (
    <section className="px-6 py-24 sm:py-32">
      <SectionHeader kicker="Will you join us?" title="RSVP" />
      <div
        className="mx-auto mt-12 max-w-xl rounded-t-[10rem] rounded-b-2xl border-2 border-secondary bg-card px-7 pt-24 pb-10 text-card-foreground sm:px-10"
        style={{ boxShadow: "var(--shadow-elegant)" }}
      >
        {submittedName ? (
          <div role="status" className="py-6 text-center">
            <MarigoldFlower className="mx-auto size-14" />
            <p className="mt-5 font-display text-3xl text-primary sm:text-4xl">
              Dhanyavaad, {submittedName}! See you in Udaipur.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="rsvp-name" className="text-xl font-semibold">
                Your name
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                maxLength={80}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={FIELD_CLASS}
              />
            </div>

            <div>
              <label htmlFor="rsvp-guests" className="text-xl font-semibold">
                Number of guests
              </label>
              <select
                id="rsvp-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={FIELD_CLASS}
              >
                {GUEST_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-6 py-3.5 font-display text-2xl text-primary-foreground transition-opacity hover:opacity-90"
            >
              Send RSVP
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
