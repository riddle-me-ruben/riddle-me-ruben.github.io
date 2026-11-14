import { Badge, Card, CardBody, DocSection, MarkerList, SectionHeading, Table } from '../../components/ui.jsx'

const SUMMARY = [
  { label: 'Users affected', value: 'Every pilot user', note: 'Wrong balances appeared for about one day' },
  { label: 'Sprint correctness', value: 'About 93%', note: 'Below the 99.99% objective' },
  { label: 'Reserve remaining', value: 'About $950', note: 'Roughly one sixth of contingency' },
  { label: 'Recovery impact', value: 'About 1 week', note: 'Settlement returns later; release date stays' },
]

const DECISIONS = [
  ['8:15 AM', 'Disable settlement and payment redirects; notify every pilot user.', 'Sebastian Lucero-Chavez and Brenden Ucol'],
  ['10:00 AM', 'Ruben Martinez applies the fix, Sebastian Ochoa retests it, and Waldo documents the component.', 'Sebastian Lucero-Chavez'],
  ['11:30 AM', 'Assign Sebastian Ochoa as owner of the unequal-impact investigation.', 'Sebastian Lucero-Chavez'],
  ['3:30 PM', 'Have Waldo lead one walkthrough before the retest without making him responsible for the repair.', 'Sebastian Lucero-Chavez'],
]

const RISKS = [
  {
    risk: 'Provider updates change links or payment data',
    chance: '50%',
    owner: 'Ruben Martinez',
    response: 'Hold each update and test it in staging before activation.',
  },
  {
    risk: 'Calculation errors affect one user group more than another',
    chance: '30%',
    owner: 'Sebastian Ochoa',
    response: 'Open a fairness review and pause calculation releases.',
  },
  {
    risk: 'Critical knowledge is held by one person',
    chance: '40%',
    owner: 'Brenden Ucol',
    response: 'Pair a second owner and require documentation before merging.',
  },
]

const HANDOFF = [
  ['Days 1–2', 'Record the walkthrough, data flow, and provider inventory.'],
  ['Days 3–4', 'Document settlement rules, rounding, edge cases, and test coverage.'],
  ['Days 5–6', 'Transfer provider accounts, deployment access, and update procedures.'],
  ['Days 7–9', 'Pair on component changes, then complete a no-notes teach-back.'],
  ['Day 10', 'Review final documentation, close questions, and remove departing access.'],
]

export default function CrisisResponse() {
  return (
    <article className="stack-xl">
      <header>
        <p className="breadcrumb">Sprint 5 / Crisis Response</p>
        <SectionHeading
          eyebrow="Sprint 5"
          title="Crisis Response Memo"
          description="The decisions, reliability controls, personnel handoff, and executive recommendation produced during ShareTab's November 12, 2026 crisis exercise."
        />
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {SUMMARY.map((item) => (
          <Card key={item.label} variant="accent">
            <CardBody>
              <p className="label mb-1">{item.label}</p>
              <p className="text-xl font-bold text-neon-300">{item.value}</p>
              <p className="mt-1 text-xs leading-5 text-ink-400">{item.note}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <DocSection title="Situation and triage">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardBody>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-ink-50">Confirmed</h3>
                <Badge tone="danger">Incident active</Badge>
              </div>
              <MarkerList
                items={[
                  'A payment-provider update changed settlement data and produced wrong balances for every pilot user.',
                  'Members who owed a balance were affected more than the people who paid first.',
                  'The settlement and payment-redirect features were disabled to stop additional incorrect results.',
                  'The lead developer gave ten business days of notice, creating a critical knowledge-transfer risk.',
                ]}
              />
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <h3 className="mb-3 text-base font-semibold text-ink-50">Still unresolved</h3>
              <MarkerList
                items={[
                  'The reason members who owed balances were affected more heavily.',
                  'Whether customer data was exposed; the provider investigation remained open.',
                  'Which outside payments users made after seeing the incorrect balances.',
                ]}
              />
              <p className="mt-4 border-t border-ink-700 pt-4 text-sm leading-6 text-ink-400">
                The team will not claim that data was or was not exposed until the provider confirms the result.
              </p>
            </CardBody>
          </Card>
        </div>
      </DocSection>

      <DocSection title="Decision log">
        <Table columns={['Time', 'Decision', 'Decision owner']}>
          {DECISIONS.map(([time, decision, owner]) => (
            <tr key={time}>
              <td className="whitespace-nowrap font-medium text-neon-300">{time}</td>
              <td>{decision}</td>
              <td>{owner}</td>
            </tr>
          ))}
        </Table>
      </DocSection>

      <DocSection title="Reliability and governance response">
        <div className="grid gap-4 lg:grid-cols-3">
          <Card>
            <CardBody>
              <p className="eyebrow">Reliability</p>
              <h3 className="mb-2 text-base font-semibold text-ink-50">Correctness budget exhausted</h3>
              <p className="text-sm leading-6 text-ink-300">
                Correctness fell to about 0% during the incident and about 93% for the sprint. Calculation releases
                remain paused until the repair passes the 99.99% objective and the Incident Commander approves it.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <p className="eyebrow">Monitoring</p>
              <h3 className="mb-2 text-base font-semibold text-ink-50">Check every group daily</h3>
              <p className="text-sm leading-6 text-ink-300">
                Sebastian Ochoa owns a daily error-rate check by user group and payment method, plus validation before
                provider updates and at each sprint close. Any incorrect amount is escalated during the pilot.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <p className="eyebrow">Transparency</p>
              <h3 className="mb-2 text-base font-semibold text-ink-50">Document what drives each balance</h3>
              <p className="text-sm leading-6 text-ink-300">
                The response adds settlement design notes, provider-version records, transaction input-and-result logs,
                and a plain-language explanation of the balance calculation.
              </p>
            </CardBody>
          </Card>
        </div>
      </DocSection>

      <DocSection title="Updated risk register">
        <Table columns={['Risk', 'Chance', 'Owner', 'Trigger response']}>
          {RISKS.map((item) => (
            <tr key={item.risk}>
              <td className="font-medium text-ink-50">{item.risk}</td>
              <td className="text-neon-300">{item.chance}</td>
              <td>{item.owner}</td>
              <td>{item.response}</td>
            </tr>
          ))}
        </Table>
      </DocSection>

      <DocSection title="Ten business day handoff">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {HANDOFF.map(([period, action]) => (
            <Card key={period}>
              <CardBody>
                <p className="eyebrow">{period}</p>
                <p className="text-sm leading-6 text-ink-300">{action}</p>
              </CardBody>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-ink-300">
          Sebastian Lucero-Chavez assumes the settlement component. Ruben Martinez assumes provider integration and
          deployment. Pairing and teach-back reduce the risk created by concentrating this knowledge in one person.
        </p>
      </DocSection>

      <DocSection title="Executive recommendation">
        <Card variant="accent">
          <CardBody>
            <p className="eyebrow">Recommended path</p>
            <h3 className="mb-3 text-xl font-semibold text-neon-300">
              Cut paid spending analytics from the first release and retest settlement before restoring it.
            </h3>
            <p className="text-sm leading-7 text-ink-200">
              Reallocating the analytics effort covers the repair, governance work, and handoff without requesting new
              money. Settlement returns about one week later, while the planned first-release date remains unchanged.
            </p>
          </CardBody>
        </Card>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardBody>
              <h3 className="mb-3 text-sm font-semibold text-ink-50">Approvals requested</h3>
              <MarkerList
                items={[
                  'Remove paid spending analytics from the first release.',
                  'Use management reserve if the remaining contingency is exhausted before provider credits arrive.',
                  'Confirm Sebastian Ochoa can pause calculation releases as the incident owner.',
                ]}
              />
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <h3 className="mb-3 text-sm font-semibold text-ink-50">Condition that changes the recommendation</h3>
              <p className="text-sm leading-6 text-ink-300">
                If the provider confirms that ShareTab user data was exposed, the team recommends pausing the project
                instead of continuing with the reduced scope.
              </p>
            </CardBody>
          </Card>
        </div>
      </DocSection>
    </article>
  )
}
