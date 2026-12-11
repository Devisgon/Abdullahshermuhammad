import Link from 'next/link';
import { citationPost } from '@/content/blog';
import { Article, Banner, Comparison, articleMetadata } from '../Article';

export const metadata = articleMetadata(citationPost, "RAG Citation Accuracy: Can You Trust Your AI Chatbot?");

export default function Page() {
  return (
    <Article post={citationPost} banner="chatbot-citation-audit" cta="Book an AI chatbot citation audit">
      <p>A customer asks whether they can return a product after 30 days. Your support chatbot correctly explains the return window. Then the customer taps the citation and lands on the shipping policy. Where can they check whether their purchase qualifies?</p>
      <p>Retrieval-augmented generation (RAG) retrieves external information before generating a response. RAG citation accuracy measures whether a cited passage actually supports the claim beside it. Test the answer, the evidence and the link the customer receives.</p>
      <h2>How correct answers end up with unusable references</h2>
      <p>A knowledge base may contain a product manual, a pricing table and several versions of the same customer policy. Finding the right document is one step. Choosing its supporting paragraph, carrying that reference through generation and displaying it to an authorised reader are separate steps.</p>
      <p>In June 2026, developers reported raw citation markers appearing in file search responses while the structured annotations needed for clickable references were missing. OpenAI Support confirmed a fix on June 14. This incident gives teams a specific regression test. Open a citation through the customer interface and verify the passage it displays. <a href="https://community.openai.com/t/file-citations-bug-in-file-search-citations-using-gpt-5-5/1383150">Original report and support update</a>.</p>
      <h2>Seven common causes of poor RAG citation accuracy</h2>
      <ol>
        <li>Incorrect retrieval. A refund question retrieves a payment-processing guide because the two share terms.</li>
        <li>Wrong passage. The correct handbook appears, but the link opens a paragraph about delivery. Record the page, section or stable passage ID.</li>
        <li>Outdated version. A superseded policy still ranks highly. Filter for the version applicable to the customer and transaction.</li>
        <li>Unsupported claim. The source gives a return window, while the answer adds a promise of free return shipping.</li>
        <li>Broken metadata. The application loses the file ID, page reference or annotation before rendering a link.</li>
        <li>Incomplete evidence. A multi-part answer cites the deadline but leaves its exception unsupported.</li>
        <li>Missing access checks. Restrict retrieval to documents the user may access and verify permissions when opening the cited source.</li>
      </ol>
      <Banner src="check-supporting-passage" alt="Does the source support the claim? Check the exact passage." />
      <h2>How to measure AI chatbot citation verification</h2>
      <Comparison rows={[
        ["Metric","Question for the reviewer"],
        ["Answer accuracy","Is the decision correct for this customer?"],
        ["Citation accuracy","Does the cited passage support its associated claim?"],
        ["Citation completeness","What share of claims requiring evidence have adequate references?"],
        ["Retrieval recall","How many expected passages appeared among the retrieved results?"],
        ["Source validity","Can this user open the correct reference?"],
        ["Faithfulness","Does the answer stay within the retrieved evidence?"],
        ["Document freshness","Was the approved, applicable version used?"],
      ]} />
      <p>For an answer with multiple policies, score each material claim. Record missing references as failures where a citation is required. Score an appropriate escalation separately when the source is unavailable.</p>
      <h2>Run a ten-question citation audit</h2>
      <p>For each question, prepare the expected answer, approved document, exact supporting passage, version and fallback when evidence is unavailable. Run the question from the intended user role. Save what was retrieved and what the customer could open.</p>
      <Comparison rows={[
        ["Illustrative test question","Answer correct?","Citation correct?"],
        ["Refund eligibility","Yes","Yes"],
        ["Cancellation period","Yes","No"],
        ["Warranty coverage","Yes","Yes"],
        ["Shipping charges","Yes","Yes"],
        ["Account deletion","No","No"],
        ["Subscription renewal","Yes","Yes"],
        ["Payment methods","Yes","Yes"],
        ["Product replacement","Yes","No"],
        ["Technical support","Yes","Yes"],
        ["Data retention","Yes","Yes"],
      ]} />
      <p>Each test here requires one citation. Nine correct answers give 90% answer accuracy. Seven correct citations give 70% citation accuracy. Revisit cancellation and replacement first to learn how correct answers acquired the wrong evidence. For account deletion, investigate both the response and its source.</p>
      <p>Expand the set across permissions, policy exceptions, old transactions and software versions before using the result to make a release decision.</p>
      <h2>Two practical examples of passage-level testing</h2>
      <p>These are hypothetical evaluations with ten questions per run.</p>
      <h3>1. E-commerce returns and refunds</h3>
      <p>An online retailer’s bot explains the return period correctly but cites unrelated shipping material. Index approved return policies by topic and version, attach a passage identifier and verify the referenced text before displaying the answer. Escalate when eligibility cannot be established.</p>
      <Comparison rows={[
        ["E-commerce test","Before","After"],
        ["Correct answers","9 of 10","9 of 10"],
        ["Correct citations","6 of 10","9 of 10"],
        ["Citation accuracy","60%","90%"],
      ]} />
      <p>Citation accuracy improves by 30 percentage points in the example. The retailer can now diagnose the remaining reference failure directly.</p>
      <h3>2. A SaaS integration assistant</h3>
      <p>A customer using the current product receives instructions for a deprecated integration. Label documents by supported software version, filter retrieval and require a passage compatible with the customer’s installation. Escalate when compatible documentation is missing.</p>
      <Comparison rows={[
        ["SaaS test","Before","After"],
        ["Correct answers","8 of 10","9 of 10"],
        ["Correct citations","5 of 10","9 of 10"],
        ["Citation accuracy","50%","90%"],
      ]} />
      <p>The 40-percentage-point change is illustrative. Review <Link href="/blog/chatbot-knowledge-freshness/">chatbot knowledge freshness</Link> when a valid link opens a superseded guide.</p>
      <h2>Solutions for improving RAG citation accuracy</h2>
      <ol>
        <li>Custom RAG verification by Abdullah Sher Muhammad through Devisgon. My first recommendation for teams with internal documents and customer-specific policies is a <Link href="/ai-chatbot/">custom support chatbot</Link> with passage checks, versioned sources, role-based access, escalation and regression tests. A one-time project is available without a mandatory Devisgon software subscription. Models, storage and hosting may carry ongoing costs.</li>
        <li><a href="https://docs.ragas.io/">Ragas</a> supports evaluation of retrieval and response faithfulness. Add tests for the passage the citation actually opens.</li>
        <li><a href="https://deepeval.com/">DeepEval</a> provides evaluation tools you can extend with checks tailored to your documentation.</li>
        <li><a href="https://www.langchain.com/langsmith">LangSmith</a> supports tracing and evaluation so teams can inspect retrieved passages and apply their own scoring criteria.</li>
      </ol>
      <h2>How a verification workflow fits into support</h2>
      <p>Receive the question, determine its scope and retrieve authorised documents. Generate an answer against the selected passages. Check claim support, version, permissions and link resolution before delivery. Offer a supported partial answer or a human handoff if the evidence runs out.</p>
      <p>When comparing a generic chatbot with custom development, try the same ten questions in each. Inspect the actual links, version controls, workflow integrations and review effort. Include licence or usage fees and ongoing infrastructure costs in the comparison.</p>
      <h2>Frequently asked questions</h2>
      <h3>Can a correct answer have an incorrect citation?</h3>
      <p>Yes. In the cancellation example the answer passes and the passage fails. Score the two independently.</p>
      <h3>Does retrieval eliminate unsupported answers?</h3>
      <p>Retrieved information may be stale, irrelevant or insufficient for a claim. Test what the final response says against the passage.</p>
      <h3>Can we automate citation verification?</h3>
      <p>Automate document ID, version, permission and link checks. Use semantic evaluation and human review to resolve ambiguous claim support.</p>
      <h3>When should we repeat the audit?</h3>
      <p>Repeat it after changing the model, retrieval settings, index, document versions or customer interface. Also run it when staff regularly have to investigate broken references.</p>
      <h2>Book an AI chatbot citation audit</h2>
      <p>Bring ten support questions, their expected passages and the answers customers actually see. Abdullah Sher Muhammad and Devisgon can trace where evidence goes missing and design verification around your documentation and support workflow.</p>
    </Article>
  );
}
