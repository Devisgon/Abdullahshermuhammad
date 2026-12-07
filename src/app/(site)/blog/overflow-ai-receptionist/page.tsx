import Link from 'next/link';
import { callbackPost, missedPost, overflowPost } from '@/content/blog';
import { Article, Banner, Comparison, articleMetadata } from '../Article';

export const metadata = articleMetadata(overflowPost);
export default function Overflow() {
  return (
    <Article
      post={overflowPost}
      cta="Request an AI receptionist phone coverage pilot"
      banner="phone-coverage-pilot"
    >
      <p>
        Your HVAC receptionist is already speaking to a customer when a second
        homeowner calls for an urgent repair. Both technicians are on site.
        Should AI pick up that second call, or should it answer every call from
        now on?
      </p>
      <p>
        <strong>
          If calls go unanswered mainly when the line is busy, start with an
          overflow AI receptionist.
        </strong>{' '}
        If the gap is evenings and weekends, start with after-hours answering.
        Consider full coverage when routine calls take up much of the day and
        you can reliably hand complex requests to a person.
      </p>
      <h2>What is an overflow AI receptionist?</h2>
      <p>
        An overflow AI receptionist is a voice assistant that takes a live call
        when an employee is unavailable. Your phone system tries the team first.
        If the line is busy or nobody picks up within a configured time, the
        call transfers to the assistant.
      </p>
      <p>
        It can collect the caller’s name, number, location and service request,
        check the service area and offer approved appointment times. If the
        caller hangs up before the transfer, use a{' '}
        <Link href={missedPost.path}>missed call automation workflow</Link> to
        follow up.
      </p>
      <h2>Overflow, after-hours or full AI phone coverage?</h2>
      <Comparison
        rows={[
          ['Question', 'Overflow only', 'After-hours', 'Full coverage'],
          [
            'Who answers first?',
            'Your team',
            'Team by day, AI after closing',
            'AI',
          ],
          [
            'When does AI answer?',
            'Busy or unanswered lines',
            'Evenings, weekends or holidays',
            'Every initial call',
          ],
          [
            'Simultaneous calls',
            'During overflow',
            'During closed hours',
            'All covered hours',
          ],
          [
            'Human role',
            'Primary contact',
            'Daytime and on-call cover',
            'Transfers and exceptions',
          ],
          ['Setup effort', 'Low to moderate', 'Moderate', 'Moderate to high'],
          [
            'Best fit',
            'Busy reception desk',
            'Evening enquiries',
            'High routine volume',
          ],
        ]}
      />
      <p>
        Check simultaneous call limits with your provider. You can combine
        overflow during opening hours with after-hours answering on the same
        number. Set separate rules for holidays and days when nobody is on call.
      </p>
      <Banner
        src="review-call-coverage"
        alt="When do calls go unanswered? Review one week of calls."
      />
      <h2>Use one week of call logs to choose a pilot</h2>
      <p>
        Pick a representative week. Mark the time, whether the business was
        open, whether another call was active and who answered. Flag repeat
        callers, spam and existing appointments. Link genuine enquiries to
        completed callbacks and booked work.
      </p>
      <Comparison
        rows={[
          ['Illustrative weekly call log', 'Calls'],
          ['Answered by employees', '105'],
          ['Unanswered during opening hours', '25'],
          ['Unanswered after closing', '20'],
          ['Total incoming', '150'],
        ]}
      />
      <p>
        Here, 25 + 20 = 45 unanswered calls, or <strong>30% of 150</strong>.
        After-hours coverage alone would leave 25 daytime calls unaddressed. An
        overflow-only daytime pilot would leave 20 evening calls uncovered.
        Testing both windows lets the receptionist keep handling the 105 calls
        already reaching the desk.
      </p>
      <p>
        Compare the number of genuine service requests in each window before
        estimating potential revenue. A repeat caller checking an appointment
        shouldn’t count as a new lead.
      </p>
      <h2>Five AI receptionist options for small businesses</h2>
      <ol>
        <li>
          <strong>
            <Link href="/ai-receptionist/">
              Custom AI receptionist development by Abdullah Sher Muhammad at
              Devisgon
            </Link>
            .
          </strong>{' '}
          My first recommendation for businesses with specific routing, CRM,
          calendar and human handoff rules. A one-time development engagement
          can cover intake, booking, escalation and reports. Telephony, hosting
          and AI usage may still carry recurring costs.
        </li>
        <li>
          <a href="https://www.retellai.com/">Retell AI</a> provides
          infrastructure for conversational voice agents and intake workflows.
        </li>
        <li>
          <a href="https://vapi.ai/">Vapi</a> is a developer-oriented option for
          configurable voice applications and integrations.
        </li>
        <li>
          <a href="https://smith.ai/">Smith.ai</a> offers receptionist services
          for teams evaluating outsourced call handling.
        </li>
        <li>
          <a href="https://www.bland.ai/">Bland AI</a> provides voice automation
          infrastructure for custom phone workflows.
        </li>
      </ol>
      <p>
        Ask each provider to demonstrate what happens when a caller wants a
        person and the transfer fails. Check whether the team gets a task with
        the original request and contact details.
      </p>
      <h2>Two phone coverage examples</h2>
      <p>
        These are illustrative pilots. The numbers are hypothetical and do not
        represent verified client results.
      </p>
      <h3>1. An HVAC company with an existing receptionist</h3>
      <p>
        The receptionist handles 90 of 120 weekly calls. The other 30 arrive
        during busy periods. The phone system routes those calls to an{' '}
        <Link href="/ai-call-agents/">AI voice agent</Link> that collects
        service details, creates a CRM record and assigns the next action.
        Urgent requests follow the company’s escalation rules.
      </p>
      <p>
        Suppose the assistant handles 24 of those 30 calls. Twelve qualify and
        four become bookings. At $350 each, that’s{' '}
        <strong>$1,400 in gross booked value</strong> before expenses. Review
        the six calls that still went unanswered and check whether the four
        appointments become completed jobs.
      </p>
      <h3>2. A plumbing team without evening staff</h3>
      <p>
        Two technicians need uninterrupted evenings, but some calls require
        attention before morning. Their after-hours AI receptionist collects the
        caller’s name, number, property location, problem, urgency indicators
        and preferred appointment time.
      </p>
      <p>
        Routine requests enter the next-day{' '}
        <Link href={callbackPost.path}>callback queue</Link>. Requests matching
        an approved urgent condition go to the on-call employee. The assistant
        leaves diagnosis and commitments to the team.
      </p>
      <p>
        Of 20 evening calls, eight qualify and three book. Compare the
        contribution from completed work against the cost of answering all 20
        calls, including staff time spent reviewing and returning them.
      </p>
      <h2>What should happen after the AI answers?</h2>
      <p>
        Apply the coverage rule, collect only necessary details and save them
        against the customer record. Confirm an appointment only after the
        calendar accepts it. Otherwise, create an assigned task, notify the
        employee and track the outcome.
      </p>
      <p>
        Keep prices tied to approved information. Avoid technical diagnoses and
        unauthorized commitments. Honour requests for a person, keep unresolved
        calls open and review privacy, recording and AI disclosure requirements
        before launch.
      </p>
      <h2>How to measure the pilot</h2>
      <p>
        Compare the same hours and weekdays before and after launch. Track the
        share of incoming calls answered, the share that qualify and the
        percentage of intake records with all required details. Measure
        completed callbacks against assigned tasks and bookings against eligible
        enquiries.
      </p>
      <p>
        Review human transfers and customer feedback together. Divide total
        pilot costs by attributable booked jobs for cost per booking. If no jobs
        were booked, report that directly.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>Can AI answer only when my team is unavailable?</h3>
      <p>
        Yes, if your phone system supports busy or no-answer routing. Test both
        conditions separately.
      </p>
      <h3>Can I keep my existing phone number?</h3>
      <p>
        Often, yes. Confirm forwarding, SIP or other integration support with
        your carrier.
      </p>
      <h3>Can an AI receptionist book appointments?</h3>
      <p>
        Yes, when connected to a calendar with approved availability, service
        and location rules.
      </p>
      <h3>Do I have to replace my receptionist?</h3>
      <p>
        No. Overflow and after-hours services can cover the periods your
        receptionist cannot answer.
      </p>
      <h3>Is custom coverage worthwhile for a small business?</h3>
      <p>
        Use the busiest uncovered window to compare likely benefits with setup,
        call usage and review costs.
      </p>
      <h2>Start with a phone coverage pilot</h2>
      <p>
        Bring a week of anonymized call logs and your opening hours. I’ll help
        you choose one coverage rule, define when a person takes over and agree
        how to measure the result.
      </p>
      <p>
        Related guide ·{' '}
        <Link href="/blog/ai-receptionist-cost-per-booking/">
          Calculate your cost per confirmed booking
        </Link>
      </p>
    </Article>
  );
}
