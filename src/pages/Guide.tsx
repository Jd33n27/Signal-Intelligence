import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";

// The Guide page is a simple informational page. It doesn't connect to the backend.
export default function Guide() {
  // We store the data for the thresholds in an array of objects.
  // This makes it easy to loop through them and draw a list of cards below.
  const signalThresholds = [
    {
      label: "Excellent",
      range: "-30 to -50 dBm",
      description: "Maximum signal strength. High speed and low latency.",
    },
    {
      label: "Good",
      range: "-50 to -60 dBm",
      description: "Stable connection. Suitable for streaming and gaming.",
    },
    {
      label: "Fair",
      range: "-60 to -70 dBm",
      description: "Occasional drops might occur. Still usable for browsing.",
    },
    {
      label: "Poor",
      range: "-70 to -80 dBm",
      description: "Significant speed reduction. Unstable connection.",
    },
    {
      label: "Unusable",
      range: "Below -80 dBm",
      description: "Connection likely to drop frequently.",
    },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-black tracking-tighter uppercase">
          Signal Intelligence Guide
        </h1>
        <p className="text-neutral-500">
          Master the metrics of wireless communication
        </p>
      </div>

      {/* Top Explanatory Card */}
      <Card>
        <CardHeader>
          <CardTitle className="uppercase tracking-widest text-sm text-neutral-400">
            dBm vs Mbps
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-invert max-w-none text-neutral-300">
          <p>
            <strong>dBm (decibel-milliwatts)</strong> is an absolute measure of
            signal power. In wireless networking, signal strength is always
            negative. The closer to 0, the stronger the signal.
          </p>
          <p>
            <strong>Mbps (Megabits per second)</strong> measures bandwidth—the
            rate at which data is transferred. While dBm measures power, Mbps
            measures capacity. High dBm often correlates with high Mbps, but
            congestion and noise (quality score) also play critical roles.
          </p>
        </CardContent>
      </Card>

      {/* Thresholds List */}
      <div className="grid grid-cols-1 gap-4">
        <h2 className="text-xl font-bold uppercase tracking-tight pt-4">
          Signal Strength Thresholds
        </h2>

        {/*
          We use the .map() function to loop over our 'signalThresholds' array.
          For every item in the array, it creates a <Card> component.
          The 'key' prop is required by React to keep track of list items efficiently.
        */}
        {signalThresholds.map((threshold) => (
          <Card key={threshold.label} className="border-l-4 border-l-white">
            <CardContent className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="font-bold text-lg">{threshold.label}</span>
                <p className="text-neutral-400 text-sm">
                  {threshold.description}
                </p>
              </div>
              {/* This displays the specific range like "-30 to -50 dBm" */}
              <div className="font-mono bg-white text-black px-3 py-1 rounded text-sm font-bold">
                {threshold.range}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom Glossary Card */}
      <Card>
        <CardHeader>
          <CardTitle className="uppercase tracking-widest text-sm text-neutral-400">
            Glossary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div>
            <span className="font-bold text-white block">Quality Score</span>
            <p className="text-neutral-400">
              An aggregate metric (0-100) representing signal stability and
              signal-to-noise ratio.
            </p>
          </div>
          <div>
            <span className="font-bold text-white block">Frequency (GHz)</span>
            <p className="text-neutral-400">
              The carrier frequency of the signal. Which is (2.4GHz).
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
