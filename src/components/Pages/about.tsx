export default function Experience() {
  return (
    <section id="about">
      <div className="dshead"><h2>Experience</h2><small>01 / Career</small></div>
      <details id="rubrik" open>
        <summary>
            <span className="dsrow"><strong>Rubrik</strong><time>Jul 2026 – Present</time></span>
            <span className="job">Software Engineer 2</span>
        </summary>
        <ul className="body">
          <li>Built an AI pipeline to route CI failures before filing tickets. Shadow testing and confidence calibration helped bring misattribution to <b>15% for high-confidence diagnoses</b>, compared with a <b>41% baseline across all monorepo CI failures</b>.</li>
          <li>Led Rubrik’s organization-wide migration to GitHub branch-based stacked PRs with adoption by <b>1,000+ engineers</b>, making the build-to-merge process <b>7× faster</b>. Automated merges and conflict recovery across two Jenkins pipelines handling <b>25 job-hours daily</b>.</li>
          <li>Built a human-in-the-loop agentic workflow to triage failures across <b>250 CI pipelines</b> spanning all Rubrik products. Used engineers’ corrections to improve root cause analysis accuracy from <b>60% to 85% in 3 months</b>.</li>
          <li>Led the development of the Pipeline Noise Reduction and Developer Experience dashboards in Snowflake and PostgreSQL. Worked with multiple teams to analyze <b>60-day trends</b> in root cause attribution accuracy, confidence calibration and stacked PR merge reliability, then <b>presented findings to senior engineering leaders</b>.</li>
        </ul>
      </details>
      <details id="powerhouse">
        <summary>
            <span className="dsrow"><strong>Powerhouse9ja</strong><time>Jan 2026 – Jul 2026</time></span>
            <span className="job">Founding Software Engineer</span>
        </summary>
        <ul className="body">
          <li>Maintained <b>99% staging uptime</b> during the platform’s initial rollout by provisioning Azure networking, applications and compute with Terraform.</li>
          <li>Created an audit trail for <b>4 types of records</b> by storing draw logs, tickets, user activity and transaction exports in Azure Data Lake Storage and building a Snowflake synchronization pipeline.</li>
          <li>Optimized the transaction and draw backend to keep ticket purchase API latency <b>under 400 ms</b> and complete winner selection in <b>under 2 seconds</b>.</li>
        </ul>
      </details>
      <details id="capgemini">
        <summary>
            <span className="dsrow"><strong>Capgemini</strong><time>Jun 2021 – Jul 2024</time></span>
            <span className="job">Software Engineer → Software Engineer 2</span>
        </summary>
        <ul className="body">
          <li>Cut cloud deployment time by <b>50%</b> by replacing manual provisioning with a one-click workflow built on ServiceNow, Python, Terraform and Azure DevOps.</li>
          <li>Reduced monthly compute costs by <b>about 40%</b> by scheduling <b>100 EC2 instances</b> with AWS Lambda to limit idle time.</li>
          <li>Shortened provisioning time for new environments by <b>30%</b> by standardizing AWS and Azure deployments with reusable Terraform modules.</li>
        </ul>
      </details>
    </section>
  );
}
