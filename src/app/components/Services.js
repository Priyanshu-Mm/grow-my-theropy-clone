import FadeIn from "./FadeIn";

export default function Services() {
  return (
    <FadeIn>
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">

          <div>
            <h3 className="text-lg font-medium mb-2">
              Individual Therapy
            </h3>
            <p className="text-sm text-gray-600">
              One-on-one sessions focused on self-understanding, growth, and
              emotional balance.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">
              Anxiety Support
            </h3>
            <p className="text-sm text-gray-600">
              Learn practical tools to manage anxiety, reduce overwhelm, and
              regain a sense of calm.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">
              Life Transitions
            </h3>
            <p className="text-sm text-gray-600">
              Support through change, uncertainty, and new chapters in your
              personal or professional life.
            </p>
          </div>

        </div>
      </section>
    </FadeIn>
  );
}
