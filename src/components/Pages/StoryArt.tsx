export default function StoryArt({ slug }: { slug: string }) {
  switch (slug) {
    case "fairshare":
      return (
        <svg viewBox="0 0 280 176" aria-label="A receipt split into two shares" role="img">
        <g fill="var(--page)" stroke="currentColor" strokeWidth="1.4">
            <path d="M26 18H133V157L124 152L115 157L106 152L97 157L88 152L79 157L70 152L61 157L52 152L43 157L34 152L26 157Z"/>
        <path d="M133 101H146Q157 101 157 90V65Q157 54 168 54H178M146 101Q157 101 157 112V119Q157 129 168 129H178" fill="none"/>
        <rect x="178" y="32" width="85" height="45" rx="4"/>
            <rect x="178" y="106" width="85" height="45" rx="4"/>
          </g>
        <g fill="currentColor" fontFamily="monospace" fontSize="12" xmlSpace="preserve">
            <text x="42" y="40" fontWeight="bold">TABLE 02</text>
            <text x="40" y="65">Pasta   $20</text>
            <text x="40" y="84">Salad   $10</text>
            <text x="40" y="103">Shared  $12</text>
            <text x="40" y="134" fontWeight="bold">TOTAL   $42</text>
            <text x="190" y="59">Sam  $26</text>
            <text x="190" y="133">Jo   $16</text>
          </g>
        <path stroke="var(--rust)" d="M39 47H121M39 115H121" strokeDasharray="3 2"/>
          <circle fill="var(--rust)" cx="153" cy="101" r="4"/>
        </svg>
      );
    case "terrazure":
      return (
        <svg viewBox="0 0 280 176" role="img" aria-label="Terraform connecting to AWS and Azure">
        <g stroke="currentColor" fill="var(--page)" strokeWidth="1.6">
            <path d="M82 88H139V46H193M139 88V132H193" fill="none"/>
            <rect x="16" y="66" width="94" height="45" rx="3"/>
            <rect x="175" y="24" width="86" height="45" rx="3"/>
            <rect x="175" y="110" width="86" height="45" rx="3"/>
          </g>
        <circle cx="139" cy="88" r="5" fill="var(--rust)"/>
          <g fill="currentColor" fontSize="13" textAnchor="middle" fontFamily="monospace">
            <text x="63" y="93">Terraform</text>
            <text x="218" y="51">AWS</text>
            <text x="218" y="137">Azure</text>
          </g>
        </svg>
      );
    case "elastic-face-recognition":
      return (
        <svg viewBox="0 0 280 176" role="img" aria-label="A queue distributing work to three workers">
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M30 70H137M30 106H137M137 88H198M165 88V37H198M165 88V139H198"/>
        <g fill="var(--page)">
            <rect x="198" y="20" width="56" height="34"/>
            <rect x="198" y="71" width="56" height="34"/>
            <rect x="198" y="122" width="56" height="34"/>
          </g></g>
        <path d="M38 88H134" stroke="var(--rust)" strokeWidth="16" strokeDasharray="12 5"/>
          <g fill="currentColor" fontSize="12" textAnchor="middle" fontFamily="monospace">
            <text x="83" y="59">SQS queue</text>
            <text x="226" y="42">EC2</text>
            <text x="226" y="93">EC2</text>
            <text x="226" y="144">EC2</text>
          </g>
        </svg>
      );
    default: return null;
  }
}
