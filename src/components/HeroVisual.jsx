export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Java backend engineering code preview">
      <div className="glass-card hero-visual__frame">
        <div className="code-window__header">
          <div className="code-window__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="code-window__file">WalletController.java</span>
        </div>

        <pre className="code-window__body">
          <code>
            <span className="code-ann">@RestController</span>
            {'\n'}
            <span className="code-ann">@RequestMapping</span>(
            <span className="code-str">"/api/v1/wallet"</span>){'\n'}
            <span className="code-kw">public class</span>{' '}
            <span className="code-type">WalletController</span> {'{\n\n'}
            {'  '}
            <span className="code-kw">private final</span>{' '}
            <span className="code-type">TransactionService</span> service;{'\n\n'}
            {'  '}
            <span className="code-ann">@PostMapping</span>(
            <span className="code-str">"/transfer"</span>){'\n'}
            {'  '}
            <span className="code-kw">public</span>{' '}
            <span className="code-type">ResponseEntity</span>&lt;
            <span className="code-type">Receipt</span>&gt;{' '}
            <span className="code-fn">transfer</span>({'\n'}
            {'      '}
            <span className="code-ann">@Valid @RequestBody</span>{' '}
            <span className="code-type">TransferRequest</span> req) {'{\n'}
            {'    '}
            <span className="code-cmt">// ACID-compliant JDBC &amp; Hibernate flow</span>
            {'\n'}
            {'    '}
            <span className="code-kw">return</span>{' '}
            <span className="code-type">ResponseEntity</span>.ok(service.execute(req));
            {'\n  }\n}'}
          </code>
        </pre>

        <div className="arch-flow" aria-label="Application architecture layers">
          <div className="arch-node">
            <span className="arch-node__label">API LAYER</span>
            <span className="arch-node__value">Spring / REST</span>
          </div>
          <div className="arch-node">
            <span className="arch-node__label">PERSISTENCE</span>
            <span className="arch-node__value">Hibernate / JDBC</span>
          </div>
          <div className="arch-node">
            <span className="arch-node__label">STORAGE</span>
            <span className="arch-node__value">MySQL / Postgres</span>
          </div>
        </div>
      </div>
    </div>
  );
}
