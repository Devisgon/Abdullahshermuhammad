import Link from 'next/link';
import { freshnessPost } from '@/content/blog';
import { Article, Banner, Comparison, articleMetadata } from '../Article';

export const metadata = articleMetadata(freshnessPost, "Chatbot Knowledge Freshness: Why AI Uses Outdated Policies");

export default function Page() {
  return (
    <Article post={freshnessPost} banner="knowledge-refresh-pilot" cta="Book a Knowledge Refresh Pilot">
      <p>Your refund policy changed from 30 days to 14. The website shows the new terms. Support has the update. A customer who bought yesterday asks the chatbot and still hears “30 days.” Which document did the chatbot actually read?</p>
      <p>Chatbot knowledge freshness is the ability to retrieve and apply the approved information for the customer’s situation. A retrieval-augmented generation (RAG) system can use external policies, prices, manuals and service agreements without retraining the underlying model for each change. The source file, search index, cached answer and conversation history can still hold different versions.</p>
      <h2>Why a chatbot uses last month’s information</h2>
      <h3>1. The document changed but its indexed passages survived</h3>
      <p>Many retrieval systems split a file into searchable passages and store embeddings. Uploading a replacement can leave the previous passages searchable. Inspect the retrieved text, file ID, passage ID and version from the actual request.</p>
      <h3>2. Multiple policy versions are eligible</h3>
      <p>October, November and December refund documents may use nearly identical wording. An older document can rank first for a new purchase. Filter by approval status, effective date, product and customer scope before ranking.</p>
      <h3>3. An application cache serves an earlier result</h3>
      <p>A retrieval cache may return old passages. An answer cache may return an earlier response without retrieving anything. Trace cache hits and compare the stored version with the applicable one. Model prompt caching reuses computation on matching input prefixes. An application answer cache can replay the actual old answer. <a href="https://developers.openai.com/api/docs/guides/prompt-caching">OpenAI prompt caching guide</a>.</p>
      <h3>4. An existing conversation repeats an earlier answer</h3>
      <p>A customer may have started a chat before the update. When a question depends on current terms, retrieve the applicable version again. Record the purchase date and other relevant facts so the customer gets the terms that govern their transaction.</p>
      <h3>5. Nobody owns the full refresh process</h3>
      <p>Document approval, indexing, retirement, cache invalidation and release testing may sit with different people. Give the update an owner and record when each stage completes. A stale answer alone does not identify the failing stage. <a href="https://community.openai.com/t/is-there-an-assistant-level-cache/1242256">Developer discussion about apparent caching</a>.</p>
      <h2>Where stale knowledge affects a business</h2>
      <Comparison rows={[
        ["Business area","Example consequence"],
        ["Customer support","Repeated questions and complaints"],
        ["E-commerce","Incorrect refund or shipping commitments"],
        ["Sales","An obsolete subscription price"],
        ["HR","Superseded employee policy guidance"],
        ["SaaS support","Instructions for a discontinued feature"],
        ["Compliance operations","Staff working from a retired procedure"],
      ]} />
      <Banner src="trace-policy-version" alt="Still quoting 30 days? Trace the policy version." />
      <h2>Test one policy change from source to answer</h2>
      <ol>
        <li>Choose an unambiguous rule. In this illustrative policy, orders placed before the effective date retain a 30-day window. Orders on or after it have 14 days.</li>
        <li>Establish a baseline. Save the original question, answer, exact retrieved passage, document ID and version.</li>
        <li>Publish the approved change. Record approval, effective date, customer scope and the policy owner.</li>
        <li>Run the same questions. Inspect the retrieved text. If the old passage appears, trace the index and version filters. If the new passage appears with an old answer, inspect conversation context, response reuse and generation.</li>
        <li>Retire the old version from active retrieval for new orders. Preserve access for historical orders where applicable. Refresh affected indexes and invalidate dependent application caches.</li>
        <li>Retest in fresh and existing chats. Vary the wording, test purchases on both sides of the effective date and include cases with an unknown date or missing policy.</li>
      </ol>
      <Comparison rows={[
        ["Test case","Expected behaviour under the example policy"],
        ["Order before change","Use the applicable historical 30-day rule."],
        ["Order on effective date","Use the approved 14-day rule."],
        ["Order after change, existing chat","Refresh the lookup and apply 14 days."],
        ["Purchase date missing","Ask for the date if the answer depends on it."],
        ["No approved applicable record","Explain the uncertainty and escalate."],
      ]} />
      <p>Check the citation too. A correct number with a link to the wrong version can still mislead the customer. <Link href="/blog/rag-citation-accuracy/">How to audit RAG citation accuracy</Link>.</p>
      <h2>How to measure chatbot knowledge freshness</h2>
      <Comparison rows={[
        ["Metric","What it measures"],
        ["Applicable-policy accuracy","Correct decisions divided by questions with known applicable policies"],
        ["Stale retrieval rate","Share of tested requests that retrieved a superseded passage inappropriately"],
        ["Refresh latency","Approved update to verified retrieval of the new version"],
        ["Version traceability","Share of answers linked to an identifiable source version"],
        ["Regression pass rate","Passed release tests divided by tests run"],
      ]} />
      <p>If 18 of 20 questions use the correct applicable policy, accuracy is 90%. Investigate both failures. For example, if both occur only in existing chats, compare their conversation state and cache hits before rebuilding the index.</p>
      <h2>Best solutions for improving chatbot knowledge freshness</h2>
      <ol>
        <li>Custom knowledge management by Abdullah Sher Muhammad through Devisgon. My first recommendation is a <Link href="/ai-chatbot/">knowledge refresh pilot</Link> covering document synchronisation, approval, version tracking, retirement, cache invalidation, traces and regression tests. Devisgon can scope this as a one-time project without a mandatory monthly software subscription. Hosting, models, storage and optional maintenance may recur.</li>
        <li><a href="https://developers.openai.com/api/docs/guides/tools-file-search">OpenAI File Search</a> supports managed retrieval. Your team still sets the document lifecycle, access scope and validation checks.</li>
        <li><a href="https://supabase.com/docs/guides/database/extensions/pgvector">Supabase and pgvector</a> can store embeddings alongside metadata for custom status, date and scope filters.</li>
        <li><a href="https://n8n.io/integrations/">n8n</a> can connect an approval event with processing, index updates, cache invalidation and test execution.</li>
      </ol>
      <h2>Two practical knowledge refresh scenarios</h2>
      <p>These scenarios describe hypothetical business policies and proposed tests.</p>
      <h3>1. An e-commerce refund window changes</h3>
      <p>A retailer approves 14 days for new purchases. Both versions are searchable, and the chatbot retrieves the older one. Give each version a defined period of applicability. Update the index, retire the older rule for new transactions and invalidate affected responses. Test a pre-change purchase, a new purchase and a caller who gives no purchase date. Keep the supporting passages alongside the answers.</p>
      <h3>2. A SaaS subscription changes from $49 to $69</h3>
      <p>The sales page quotes $69, but a prospect hears $49 from the assistant. Inspect the retrieval trace and cache before choosing a fix. Connect new-customer quotes to the approved $69 price. Where a legacy agreement grants $49, retrieve the customer’s plan and terms before discussing their bill. Test a prospect, a legacy account and an account whose eligibility cannot be verified.</p>
      <h2>Build a repeatable refresh workflow</h2>
      <p>Assign a version when the content owner approves an update. Synchronise the affected passages, verify the new index and switch active retrieval to the approved version. Retire superseded results for the relevant scope, invalidate caches, run regression tests and monitor production traces. Keep a rollback path for a failed update and route unresolved high-impact questions to staff.</p>
      <h2>Frequently asked questions</h2>
      <h3>Does uploading a new PDF update all answers?</h3>
      <p>Check that processing finished, the expected passages are searchable and prior versions are excluded for new transactions. Then test both new and ongoing chats.</p>
      <h3>Do we need to retrain the model when a policy changes?</h3>
      <p>A RAG chatbot can use updated external documents through its retrieval pipeline. Confirm the retrieved text and generated answer after the update.</p>
      <h3>How often should the knowledge base refresh?</h3>
      <p>Match the schedule to how frequently the content changes and how quickly errors affect customers. Approved pricing and policy changes may warrant an event-driven refresh.</p>
      <h3>Can knowledge refreshes be automated?</h3>
      <p>Yes. Integrate the approval source with indexing, cache invalidation and tests. Assign a reviewer for failed updates and ambiguous scope.</p>
      <h2>Book a Knowledge Refresh Pilot</h2>
      <p>Bring the old and new versions of one policy, its effective date and a redacted answer that still uses the old rule. Abdullah Sher Muhammad through Devisgon can trace where the earlier version entered the answer and validate the fix on current and historical cases.</p>
    </Article>
  );
}
